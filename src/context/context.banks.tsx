'use client'

import { createContext, useContext, useState, ReactNode } from 'react'
import { setupStatesBanks } from '@/setups/setup.states.bank'
import { Bank, LibsBankContext, PropsBankContext, StatesBankContext } from '@/types/types.bank'
import { delay } from '@/lib/delay'
import { createUpdateBancos, findAllBancos } from '@/service/bancos.service'

const Context = createContext<PropsBankContext | undefined>(undefined)

export const BankProvider = ({ children }: { children: ReactNode }) => {

   const [states, setStates] = useState<StatesBankContext>(setupStatesBanks)

   const libs: LibsBankContext = {
      updateState: <K extends keyof StatesBankContext>(key: K, value: StatesBankContext[K]) => {
         setStates(prev => ({ ...prev, [key]: value }))
      },

      updateStates: (values: Partial<StatesBankContext>) => {
         setStates(prev => ({ ...prev, ...values }))
      },
      statusForVariant: (status: number): "success" | "warning" | "error" | "info" => {
         switch (status) {
            case 200:
               return "success"
            case 400:
               return "warning"
            case 500:
               return "error"
            default:
               return "info" // valor padrão do tipo esperado
         }
      },
      updateBank: function <K extends keyof Bank>(key: K, value: Bank[K]): void {
         setStates(prev => ({
            ...prev,
            bank: {
               ...prev.bank,
               [key]: value
            }
         }))
      },
      createUpdateBank: async (mode: "create" | "update") => {
         libs.updateState("load", true)
         try {
            await delay()
            const response = await createUpdateBancos(mode, states.bank)
            libs.updateStates({
               ...response,
               load: false
            })
            await delay(1500)
            if (response.status === 200 && response.banco) {
               const cached = localStorage.getItem("bancos")
               const bancos: Bank[] = cached ? JSON.parse(cached) : []

               if (mode === "create") {
                  // ➕ Criação: adiciona o novo banco ao array
                  bancos.push(response.banco)
               } else if (mode === "update") {
                  // ✏️ Atualização: substitui o banco com mesmo id
                  const idx = bancos.findIndex(b => b.idbanco === response.banco.idbanco)
                  if (idx !== -1) {
                     bancos[idx] = response.banco
                  } else {
                     // caso não encontre, opcionalmente adiciona
                     bancos.push(response.banco)
                  }
               }

               // Salva e atualiza estado
               localStorage.setItem("bancos", JSON.stringify(bancos))

               libs.updateStates({
                  banks: bancos,
                  isOpen: false
               })
            }

            libs.updateState("message", "")
         } catch {
            libs.updateStates({
               status: 500,
               message: "Falha ao cadastrar o banco!"
            })
            await delay(2000)
            libs.updateState("message", "")
         } finally {
         }
      },
      async loadBancos(force = false) {
         console.log("executando loadbancos...")
         try {
            libs.updateState("load", true)
            const cached = localStorage.getItem("bancos")
            if (cached) {
               try {
                  const bancosLocal = JSON.parse(cached);
                  if (Array.isArray(bancosLocal) && bancosLocal.length > 0 && !force) {
                     console.log("Usando dados da cache");
                     libs.updateState("banks", bancosLocal);
                     return;
                  }
               } catch (err) {
                  console.error("Erro ao parsear cache:", err);
               }
            }
            await delay(1000)
            console.log("Usando dados da API")
            const bancosApi = await findAllBancos()
            console.log(bancosApi)
            libs.updateState("banks", bancosApi)
            // 3️⃣ Salva no localStorage
            localStorage.setItem("bancos", JSON.stringify(bancosApi))

         } catch (error) {
            console.log(error)
            console.error("Erro ao carregar bancos:", error)
            libs.updateStates({
               message: "Erro ao carregar bancos",
               status: 500
            })
         } finally {
            libs.updateState("load", false)
         }
      },
      openModal: function (): void {
         libs.updateState("isOpen", true)
      },
      closeModal: function (): void {
         libs.updateState("isOpen", false)
      }
   }

   return (
      <Context.Provider value={{ states, libs }}>
         {children}
      </Context.Provider>
   )
}

export const useBank = () => {
   const context = useContext(Context)
   if (!context) {
      throw new Error('useBank deve ser usado dentro de BankProvider')
   }
   return context
}

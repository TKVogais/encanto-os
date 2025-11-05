'use client'

import { createContext, useContext, useState, ReactNode } from 'react'
import { delay } from '@/lib/delay'
import { LibsLotesContext, Lote, PropsLotesContext, StatesLotesContext } from '@/types/types.lotes'
import { setupLote, setupStatesLotes } from '@/setups/setup.states.lotes'
import { createUpdateLotes, findAllLotes } from '@/service/lotes.service'

const Context = createContext<PropsLotesContext | undefined>(undefined)

export const LotesProvider = ({ children }: { children: ReactNode }) => {

   const [states, setStates] = useState<StatesLotesContext>(setupStatesLotes)

   const libs: LibsLotesContext = {
      updateState: <K extends keyof StatesLotesContext>(key: K, value: StatesLotesContext[K]) => {
         setStates(prev => ({ ...prev, [key]: value }))
      },

      updateStates: (values: Partial<StatesLotesContext>) => {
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
      updateLote: function <K extends keyof Lote>(key: K, value: Lote[K]): void {
         setStates(prev => ({
            ...prev,
            lote: {
               ...prev.lote,
               [key]: value
            }
         }))
      },
      createUpdateLote: async (mode: "create" | "update") => {
         libs.updateState("load", true)
         try {
            await delay()
            const response = await createUpdateLotes(mode, states.lote)
            libs.updateStates({
               ...response,
               load: false
            })
            await delay(1500)
            if (response.status === 200 && response.lote) {
               const cached = localStorage.getItem("lotes")
               const lotes: Lote[] = cached ? JSON.parse(cached) : []

               if (mode === "create") {
                  // ➕ Criação: adiciona o novo banco ao array
                  lotes.push(response.lote)
               } else if (mode === "update") {
                  // ✏️ Atualização: substitui o banco com mesmo id
                  const idx = lotes.findIndex(b => b.idlote === response.lote.idlote)
                  if (idx !== -1) {
                     lotes[idx] = response.lote
                  } else {
                     lotes.push(response.lote)
                  }
               }

               // Salva e atualiza estado
               localStorage.setItem("lotes", JSON.stringify(lotes))

               libs.updateStates({
                  lotes: lotes,
                  isOpen: false,
                  lote: setupLote
               })
            }

            libs.updateState("message", "")
         } catch (error) {
            console.log(error)
            libs.updateStates({
               status: 500,
               message: "Falha ao cadastrar o lote!"
            })
            await delay(2000)
            libs.updateState("message", "")
         } finally {
         }
      },
      validarLote: function (): boolean {
         const { lote } = states;
         if (
            lote.lote?.trim() === "" ||
            lote.descricao?.trim() === ""
         ) return false
         return true
      },
      compararLote: function (): boolean {
         const { lote, loteSelecionado } = states
         return (
            lote.lote === loteSelecionado.lote &&
            lote.descricao === loteSelecionado.descricao
         )
      },
      openModal: function (): void {
         libs.updateState("isOpen", true)
      },
      closeModal: function (): void {
         libs.updateState("isOpen", false)
      },
      loadLotes: async (force = false) => {
         try {
            libs.updateState("load", true)
            const cached = localStorage.getItem("lotes")
            if (cached && cached.length > 0 && !force) {
               console.log("Usando dados da cache")
               const lotesLocal = JSON.parse(cached)
               libs.updateState("lotes", lotesLocal)
               return
            }
            await delay(1000)
            console.log("Usando dados da API")
            const lotesApi = await findAllLotes()
            console.log(lotesApi)
            libs.updateState("lotes", lotesApi)
            // 3️⃣ Salva no localStorage
            localStorage.setItem("lotes", JSON.stringify(lotesApi))

         } catch (error) {
            console.log(error)
            console.error("Erro ao carregar os lotes:", error)
            libs.updateStates({
               message: "Erro ao carregar os lotes",
               status: 500
            })
         } finally {
            libs.updateState("load", false)
         }
      }
   }

   return (
      <Context.Provider value={{ states, libs }}>
         {children}
      </Context.Provider>
   )
}

export const useLotes = () => {
   const context = useContext(Context)
   if (!context) {
      throw new Error('useLotes deve ser usado dentro de LotesProvider')
   }
   return context
}

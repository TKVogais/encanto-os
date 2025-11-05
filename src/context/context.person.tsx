'use client'

import { createContext, useContext, useState, ReactNode } from 'react'
import { delay } from '@/lib/delay'
import { LibsPersonContext, Person, PropsPersonContext, StatesPersonContext } from '@/types/types.person'
import { setupStatesPerson } from '@/setups/setup.states.person'
import { createUpdatePessoas, findAllPessoas } from '@/service/pessoas.service'

const Context = createContext<PropsPersonContext | undefined>(undefined)

export const PersonProvider = ({ children }: { children: ReactNode }) => {

   const [states, setStates] = useState<StatesPersonContext>(setupStatesPerson)

   const libs: LibsPersonContext = {
      updateState: <K extends keyof StatesPersonContext>(key: K, value: StatesPersonContext[K]) => {
         setStates(prev => ({ ...prev, [key]: value }))
      },

      updateStates: (values: Partial<StatesPersonContext>) => {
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
      updatePerson: function <K extends keyof Person>(key: K, value: Person[K]): void {
         setStates(prev => ({
            ...prev,
            person: {
               ...prev.person,
               [key]: value
            }
         }))
      },
      openModal: function (): void {
         libs.updateState("isOpen", true)
      },
      closeModal: function (): void {
         libs.updateState("isOpen", false)
      },
      createUpdatePerson: async (mode: "create" | "update") => {
         libs.updateState("load", true)
         try {
            await delay()
            const response = await createUpdatePessoas(mode, states.person)
            libs.updateStates({
               ...response,
               load: false
            })
            await delay(1500)
            if (response.status === 200 && response.pessoa) {
               const cached = localStorage.getItem("pessoas")
               const pessoas: Person[] = cached ? JSON.parse(cached) : []

               if (mode === "create") {
                  // ➕ Criação: adiciona o novo banco ao array
                  pessoas.push(response.banco)
               } else if (mode === "update") {
                  // ✏️ Atualização: substitui o banco com mesmo id
                  const idx = pessoas.findIndex(b => b.idpessoa === response.pessoa.idpessoa)
                  if (idx !== -1) {
                     pessoas[idx] = response.pessoa
                  } else {
                     // caso não encontre, opcionalmente adiciona
                     pessoas.push(response.pessoa)
                  }
               }

               // Salva e atualiza estado
               localStorage.setItem("pessoas", JSON.stringify(pessoas))

               libs.updateStates({
                  persons: pessoas,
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

      async loadPessoas(force = false) {
         console.log("executando loadpessoas...")
         try {
            libs.updateState("load", true)
            const cached = localStorage.getItem("pessoas")
            if (cached) {
               try {
                  const pessoasLocal = JSON.parse(cached);
                  if (Array.isArray(pessoasLocal) && pessoasLocal.length > 0 && !force) {
                     console.log("Usando dados da cache");
                     libs.updateState("persons", pessoasLocal);
                     return;
                  }
               } catch (err) {
                  console.error("Erro ao parsear cache:", err);
               }
            }
            await delay(1000)
            console.log("Usando dados da API")
            const pessoasApi = await findAllPessoas()
            console.log(pessoasApi)
            libs.updateState("persons", pessoasApi)
            // 3️⃣ Salva no localStorage
            localStorage.setItem("pessoas", JSON.stringify(pessoasApi))

         } catch (error) {
            console.log(error)
            console.error("Erro ao carregar pessoas:", error)
            libs.updateStates({
               message: "Erro ao carregar pessoas",
               status: 500
            })
         } finally {
            libs.updateState("load", false)
         }
      },
      validarPessoa: (): boolean => {
         const { person } = states;

         if (
            person.name?.trim() === "" ||
            person.sobrenome?.trim() === "" ||
            person.tipopessoa?.trim() === "" ||
            person.cpfcnpj?.trim() === "" ||
            person.logradouro?.trim() === "" ||
            person.cep?.trim() === "" ||
            person.cidade?.trim() === "" ||
            person.estado?.trim() === "" ||
            person.numero?.trim() === "" ||
            person.email?.trim() === "" ||
            person.telefone?.trim() === "" ||
            person.bairro?.trim() === "" ||
            !person.datanasc || // garante que não seja null/undefined
            person.estadocivil?.trim() === ""
         ) {
            return false;
         }
         return true;
      },

      compararPessoas: (): boolean => {
         const { person, selectedPerson } = states;

         return (
            person.name === selectedPerson.name &&
            person.sobrenome === selectedPerson.sobrenome &&
            person.tipopessoa === selectedPerson.tipopessoa &&
            person.cpfcnpj === selectedPerson.cpfcnpj &&
            person.logradouro === selectedPerson.logradouro &&
            person.cep === selectedPerson.cep &&
            person.cidade === selectedPerson.cidade &&
            person.estado === selectedPerson.estado &&
            person.numero === selectedPerson.numero &&
            person.email === selectedPerson.email &&
            person.telefone === selectedPerson.telefone &&
            person.urlimage === selectedPerson.urlimage &&
            person.bairro === selectedPerson.bairro &&
            String(person.datanasc) === String(selectedPerson.datanasc) && // compara datas
            person.estadocivil === selectedPerson.estadocivil
         );
      }
      ,
      validarDadosBancarios: () => {
         // const { person: { databank } } = states
         // if (
         //    databank.agencia.trim() === "" ||
         //    databank.banco.nome.trim() === "" ||
         //    databank.conta.trim() === "" ||
         //    databank.pix.trim() === "" ||
         //    databank.tipoconta.trim() === ""
         // ) return false
         return true
      },
      isButtonDisabledPessoas: () => {
         const v1 = libs.validarPessoa();
         const v2 = states.databank
         const v3 = libs.validarDadosBancarios()
         if (v2) {
            return v1 && v3
         }
         return v1
      }
   }

   return (
      <Context.Provider value={{ states, libs }}>
         {children}
      </Context.Provider>
   )
}

export const usePerson = () => {
   const context = useContext(Context)
   if (!context) {
      throw new Error('usePerson deve ser usado dentro de PersonProvider')
   }
   return context
}

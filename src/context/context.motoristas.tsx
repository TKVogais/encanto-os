'use client'

import { createContext, useContext, useState, ReactNode } from 'react'
import { delay } from '@/lib/delay'
import { Motorista, StatesMotoristasContext, LibsMotoristasContext, PropsMotoristasContext } from '@/types/types.motoristas'
import { setupStatesMotoristas } from '@/setups/setup.states.motoristas'
import { createUpdateMotoristaMocked } from '@/mock/mock.motorista'

const Context = createContext<PropsMotoristasContext| undefined>(undefined)

export const MotoristasProvider = ({ children }: { children: ReactNode }) => {
   const [states, setStates] = useState<StatesMotoristasContext>(setupStatesMotoristas)

   const libs: LibsMotoristasContext = {
      updateState: <K extends keyof StatesMotoristasContext>(key: K, value: StatesMotoristasContext[K]) => {
         setStates(prev => ({ ...prev, [key]: value }))
      },

      updateStates: (values: Partial<StatesMotoristasContext>) => {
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
               return "info"
         }
      },

      updateMotorista: function <K extends keyof Motorista>(key: K, value: Motorista[K]): void {
         setStates(prev => ({
            ...prev,
            motorista: {
               ...prev.motorista,
               [key]: value,
            },
         }))
      },

      createUpdateMotorista: async (mode: "create" | "update", closeModal?: () => void) => {
         libs.updateState("load", true)
         try {
            await delay()
            const response = await createUpdateMotoristaMocked()
            libs.updateStates({
               ...response,
               load: false,
            })
            if (closeModal) closeModal()
            await delay(2000)
            libs.updateState("message", "")
         } catch {
            libs.updateStates({
               status: 500,
               message: "Falha ao cadastrar o motorista!",
            })
            await delay(2000)
            libs.updateState("message", "")
         }
      },

      validarMotorista: (): boolean => {
         const { motorista } = states
         if (
            motorista.cnh.trim() === "" ||
            motorista.pessoa.name.trim() === ""
         ) {
            return false
         }
         return true
      },

      compararMotorista: (): boolean => {
         const { motorista, motoristaSelecionado } = states
         return (
            motorista.idmotorista === motoristaSelecionado.idmotorista &&
            motorista.cnh === motoristaSelecionado.cnh &&
            motorista.pessoa.name === motoristaSelecionado.pessoa.name
         )
      },
   }

   return (
      <Context.Provider value={{ states, libs }}>
         {children}
      </Context.Provider>
   )
}

export const useMotoristas = () => {
   const context = useContext(Context)
   if (!context) {
      throw new Error('useMotoristas deve ser usado dentro de MotoristasProvider')
   }
   return context
}

'use client'

import { createContext, useContext, useState, ReactNode } from 'react'
import { delay } from '@/lib/delay'
import { lcSeguradora, pcSeguradora, scSeguradora, Seguradora } from '@/types/types.seguradoras'
import { setupStatesSeguradora } from '@/setups/setup.states.seguradora'
import { createUpdateAreaMocked } from '@/mock/mock.area'

const Context = createContext<pcSeguradora | undefined>(undefined)

export const SeguradoraProvider = ({ children }: { children: ReactNode }) => {
   const [states, setStates] = useState<scSeguradora>(setupStatesSeguradora)

   const libs: lcSeguradora = {
      updateState: <K extends keyof scSeguradora>(key: K, value: scSeguradora[K]) => {
         setStates(prev => ({ ...prev, [key]: value }))
      },

      updateStates: (values: Partial<scSeguradora>) => {
         setStates(prev => ({ ...prev, ...values }))
      },

      statusForVariant: (status: number): "success" | "warning" | "error" | "info" => {
         switch (status) {
            case 200: return "success"
            case 400: return "warning"
            case 500: return "error"
            default: return "info"
         }
      },

      updateSeguradora: <K extends keyof Seguradora>(key: K, value: Seguradora[K]) => {
         setStates(prev => ({
            ...prev,
            seguradora: { ...prev.seguradora, [key]: value }
         }))
      },

      createUpdateSeguradora: async () => {
         libs.updateState("load", true)


         try {
            await delay()
            const response = await createUpdateAreaMocked()
            libs.updateStates({
               ...response,
               load: false
            })
            await delay(2000)
            libs.updateState("message", "")
         } catch {
            libs.updateStates({
               status: 500,
               message: "Falha ao cadastrar a área!"
            })
            await delay(2000)
            libs.updateState("message", "")
         }
      },

      validarSeguradora: (): boolean => {
         const { pessoa } = states.seguradora
         if (!pessoa.name?.trim() || !pessoa.cpfcnpj?.trim()) return false
         return true
      },

      compararSeguradora: (): boolean => {
         return JSON.stringify(states.seguradora) === JSON.stringify(states.seguradoraSelecionada)
      }
   }

   return (
      <Context.Provider value={{ states, libs }}>
         {children}
      </Context.Provider>
   )
}

export const useSeguradoras = () => {
   const context = useContext(Context)
   if (!context) throw new Error('useSeguradoras deve ser usado dentro de SeguradoraProvider')
   return context
}

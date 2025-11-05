'use client'

import { createContext, useContext, useState, ReactNode } from 'react'
import { delay } from '@/lib/delay'
import { setupStatesAreas } from '@/setups/setup.states.areas'
import { Area, LibsAreasContext, PropsAreasContext, StatesAreasContext } from '@/types/types.areas'
import { createUpdateAreas, findAllAreas } from '@/service/areas.service'

// criação do context
const Context = createContext<PropsAreasContext | undefined>(undefined)

export const AreasProvider = ({ children }: { children: ReactNode }) => {
   const [states, setStates] = useState<StatesAreasContext>(setupStatesAreas)

   const libs: LibsAreasContext = {
      openModal: function (): void {
         libs.updateState("isOpen", true)
      },
      closeModal: function (): void {
         libs.updateState("isOpen", false)
      },
      updateState: <K extends keyof StatesAreasContext>(key: K, value: StatesAreasContext[K]) => {
         setStates(prev => ({ ...prev, [key]: value }))
      },

      updateStates: (values: Partial<StatesAreasContext>) => {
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

      updateArea: function <K extends keyof Area>(key: K, value: Area[K]): void {
         setStates(prev => ({
            ...prev,
            area: {
               ...prev.area,
               [key]: value
            }
         }))
      },

      createUpdateArea: async (mode: "create" | "update") => {
         libs.updateState("load", true)
         try {
            await delay()
            const response = await createUpdateAreas(mode, states.area)
            libs.updateStates({
               ...response,
               load: false
            })
            await delay(1500)
            if (response.status === 200 && response.area) {
               const cached = localStorage.getItem("areas")
               const areas: Area[] = cached ? JSON.parse(cached) : []

               if (mode === "create") {
                  areas.push({ ...response.area, lote: states.area.lote })
               } else if (mode === "update") {
                  const idx = areas.findIndex(b => b.idarea === response.area.idarea)
                  if (idx !== -1) {
                     areas[idx] = { ...response.area, lote: states.area.lote }
                  } else {
                     // caso não encontre, opcionalmente adiciona
                     areas.push({ ...response.area, lote: states.area.lote })
                  }
               }

               // Salva e atualiza estado
               localStorage.setItem("areas", JSON.stringify(areas))

               libs.updateStates({
                  areas: areas,
                  isOpen: false
               })
            }

            libs.updateState("message", "")
         } catch {
            libs.updateStates({
               status: 500,
               message: "Falha ao cadastrar a área!"
            })
            await delay(2000)
            libs.updateState("message", "")
         } finally {
         }
      },

      validarArea: function (): boolean {
         const { area } = states
         if (area.area?.trim() === "" ||
            area.hect <= 0 ||
            area.hectplant <= 0 ||
            area.plantas <= 0 ||
            area.lote?.lote?.trim() === "") return false
         return true
      },

      compararArea: function (): boolean {
         const { area, areaSelecionada } = states
         return (
            area.area === areaSelecionada.area &&
            area.hect === areaSelecionada.hect &&
            area.hectplant === areaSelecionada.hectplant &&
            area.plantas === areaSelecionada.plantas &&
            area.lote.idlote === areaSelecionada.lote.idlote
         )
      },
      async loadAreas(force = false) {
         try {
            libs.updateState("load", true)
            const cached = localStorage.getItem("areas")
            console.log(cached)
            if (cached && cached.length > 0 && !force) {
               console.log("Usando dados da cache")
               const areasLocal = JSON.parse(cached)
               libs.updateState("areas", areasLocal)
               return
            }
            await delay(1000)
            console.log("Usando dados da API")
            const areasApi = await findAllAreas()
            console.log(areasApi)
            libs.updateState("areas", areasApi)
            // 3️⃣ Salva no localStorage
            localStorage.setItem("areas", JSON.stringify(areasApi))

         } catch (error) {
            console.log(error)
            console.error("Erro ao carregar as areas:", error)
            libs.updateStates({
               message: "Erro ao carregar as areas",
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

export const useAreas = () => {
   const context = useContext(Context)
   if (!context) {
      throw new Error('useAreas deve ser usado dentro de AreasProvider')
   }
   return context
}

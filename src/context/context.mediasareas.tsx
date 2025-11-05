'use client'

import { createContext, useContext, useState, ReactNode } from "react"
import { delay } from "@/lib/delay"
import { StatesMediasAreasContext, LibsMediasAreasContext, PropsMediasAreasContext, MediaArea } from "@/types/types.mediasareas"
import { setupMediaArea, setupStatesMediasAreas } from "@/setups/setup.state.mediasareas"
import { createUpdateMediaAreas, findAllMediaAreas } from "@/service/mediasareas.service"

const Context = createContext<PropsMediasAreasContext | undefined>(undefined)

export const MediasAreasProvider = ({ children }: { children: ReactNode }) => {
  const [states, setStates] = useState<StatesMediasAreasContext>(setupStatesMediasAreas)

  const libs: LibsMediasAreasContext = {
    openModal: () => libs.updateState("isOpen", true),
    closeModal: () => libs.updateState("isOpen", false),

    updateState: <K extends keyof StatesMediasAreasContext>(key: K, value: StatesMediasAreasContext[K]) => {
      setStates(prev => ({ ...prev, [key]: value }))
    },

    updateStates: (values: Partial<StatesMediasAreasContext>) => {
      setStates(prev => ({ ...prev, ...values }))
    },

    updateMediaArea: <K extends keyof MediaArea>(key: K, value: MediaArea[K]) => {
      setStates(prev => ({ ...prev, mediaArea: { ...prev.mediaArea, [key]: value } }))
    },

    createUpdateMediaArea: async (mode: "create" | "update") => {
      libs.updateState("load", true)
      try {
        await delay()
        const response = await createUpdateMediaAreas(mode, states.mediaArea)
        console.log(response)

        libs.updateStates({
          message: response.message,
          status: response.status,
          load: false
        })

        await delay(1500)

        // ✅ Se o status for sucesso
        if (response.status === 200) {
          const cached = localStorage.getItem("mediasAreas")
          const medias: MediaArea[] = cached ? JSON.parse(cached) : []

          // Se veio um array de médias atualizadas
          if (response.mediasareas && Array.isArray(response.mediasareas)) {
            const updatedMedias = [...medias]

            response.mediasareas.forEach((updated: MediaArea) => {
              const idx = updatedMedias.findIndex(f => f.idmediaarea === updated.idmediaarea)
              if (idx !== -1) {
                updatedMedias[idx] = updated
              } else {
                updatedMedias.push(updated)
              }
            })

            localStorage.setItem("mediasAreas", JSON.stringify(updatedMedias))
            libs.updateStates({
              mediasAreas: updatedMedias,
              isOpen: false,
              mediaArea: setupMediaArea
            })
          }

          // Se veio apenas uma média (modo create)
          else if (response.mediaarea) {
            const updatedMedias = [...medias, { ...response.mediaarea, area: states.mediaArea.area }]
            localStorage.setItem("mediasAreas", JSON.stringify(updatedMedias))
            libs.updateStates({
              mediasAreas: updatedMedias,
              isOpen: false,
              mediaArea: setupMediaArea
            })
          }
        }

        libs.updateState("message", "")
      } catch (err) {
        console.error(err)
        libs.updateStates({
          status: 500,
          message: "Falha ao salvar a média da área!",
          load: false
        })
      }
    }
    ,
    validarMediaArea: () => states.mediaArea.media > 0 && states.mediaArea.area.idarea > 0,

    compararMediaArea: () =>
      states.mediaArea.media === states.mediaAreaSelecionada.media &&
      states.mediaArea.area.idarea === states.mediaAreaSelecionada.area.idarea &&
      states.mediaArea.status === states.mediaAreaSelecionada.status  ,

    statusForVariant: (status: number) => {
      switch (status) {
        case 200: return "success"
        case 400: return "warning"
        case 500: return "error"
        default: return "info"
      }
    },

    loadMediasAreas: async (force = false) => {
      try {
        libs.updateState("load", true)
        const cached = localStorage.getItem("mediasAreas")
        if (cached && cached.length > 0 && !force) {
          libs.updateState("mediasAreas", JSON.parse(cached))
          return
        }
        await delay(1000)
        const apiMediasAreas = await findAllMediaAreas()
        libs.updateState("mediasAreas", apiMediasAreas)
        localStorage.setItem("mediasAreas", JSON.stringify(apiMediasAreas))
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

export const useMediasAreas = () => {
  const context = useContext(Context)
  if (!context) throw new Error("useMediasAreas deve ser usado dentro de MediasAreasProvider")
  return context
}

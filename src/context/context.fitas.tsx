'use client'
import { createContext, useContext, useState, ReactNode } from "react"
import { delay } from "@/lib/delay"
import { setupStatesFitas, setupFita } from "@/setups/setup.states.fitas"
import { StatesFitasContext, LibsFitasContext, PropsFitasContext, Fita } from "@/types/types.fitas"
import { findAllFitas, createUpdateFitas } from "@/service/fitas.service"

const Context = createContext<PropsFitasContext | undefined>(undefined)

export const FitasProvider = ({ children }: { children: ReactNode }) => {
  const [states, setStates] = useState<StatesFitasContext>(setupStatesFitas)

  const libs: LibsFitasContext = {
    openModal: () => libs.updateState("isOpen", true),
    closeModal: () => libs.updateState("isOpen", false),

    updateState: <K extends keyof StatesFitasContext>(key: K, value: StatesFitasContext[K]) => {
      setStates(prev => ({ ...prev, [key]: value }))
    },

    updateStates: (values: Partial<StatesFitasContext>) => {
      setStates(prev => ({ ...prev, ...values }))
    },

    updateFita: <K extends keyof Fita>(key: K, value: Fita[K]) => {
      setStates(prev => ({ ...prev, fita: { ...prev.fita, [key]: value } }))
    },

    createUpdateFita: async (mode: "create" | "update") => {
      libs.updateState("load", true)
      try {
        await delay()
        const response = await createUpdateFitas(mode, states.fita)
        console.log(response)
        libs.updateStates({
          message: response.message,
          status: response.status,
          load: false
        })
        await delay(1500)
        if (response.status === 200 && response.fita) {
          const cached = localStorage.getItem("fitas")
          const fitas: Fita[] = cached ? JSON.parse(cached) : []

          if (mode === "create") fitas.push(response.fita)
          else {
            const idx = fitas.findIndex(f => f.idfita === response.fita.idfita)
            if (idx !== -1) fitas[idx] = response.fita
          }

          localStorage.setItem("fitas", JSON.stringify(fitas))
          libs.updateStates({
            fitas,
            isOpen: false,
            fita: setupFita
          })
        }

        libs.updateState("message", "")
      } catch {
        libs.updateStates({ status: 500, message: "Falha ao salvar a fita!" })
      }
    },

    validarFita: () => states.fita.fita.trim() !== "" && states.fita.hex.trim() !== "",

    compararFita: () => states.fita.fita === states.fitaSelecionada.fita && states.fita.hex === states.fitaSelecionada.hex,

    statusForVariant: (status: number) => {
      switch (status) {
        case 200: return "success"
        case 400: return "warning"
        case 500: return "error"
        default: return "info"
      }
    },

    loadFitas: async (force = false) => {
      try {
        libs.updateState("load", true)
        const cached = localStorage.getItem("fitas")
        if (cached && cached.length > 0 && !force) {
          libs.updateState("fitas", JSON.parse(cached))
          return
        }
        await delay(1000)
        const apiFitas = await findAllFitas()
        libs.updateState("fitas", apiFitas)
        localStorage.setItem("fitas", JSON.stringify(apiFitas))
      } finally { libs.updateState("load", false) }
    }
  }

  return <Context.Provider value={{ states, libs }}>{children}</Context.Provider>
}

export const useFitas = () => {
  const context = useContext(Context)
  if (!context) throw new Error("useFitas deve ser usado dentro de FitasProvider")
  return context
}

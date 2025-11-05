'use client'

import { createContext, useContext, useState, ReactNode } from 'react'
import { delay } from '@/lib/delay'
import { LibsPermissoesContext, Permissao, PropsPermissoesContext, StatesPermissoesContext } from '@/types/types.permissoes'
import { setupStatesPermissoes } from '@/setups/setup.states.permissoes'
import { createUpdatePermissoes, findAllPermissoes } from '@/service/permissoes.service'

const Context = createContext<PropsPermissoesContext | undefined>(undefined)

export const PermissoesProvider = ({ children }: { children: ReactNode }) => {

  const [states, setStates] = useState<StatesPermissoesContext>(setupStatesPermissoes)

  const libs: LibsPermissoesContext = {
    updateState: <K extends keyof StatesPermissoesContext>(key: K, value: StatesPermissoesContext[K]) => {
      setStates(prev => ({ ...prev, [key]: value }))
    },

    updateStates: (values: Partial<StatesPermissoesContext>) => {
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

    updatePermissao: function <K extends keyof Permissao>(key: K, value: Permissao[K]): void {
      setStates(prev => ({
        ...prev,
        permissao: {
          ...prev.permissao,
          [key]: value
        }
      }))
    },

    createUpdatePermissao: async (mode: "create" | "update") => {
      libs.updateState("load", true)
      try {
        await delay()
        const response = await createUpdatePermissoes(mode,states.permissao)
        libs.updateStates({
          ...response,
          load: false
        })

        await delay(1500)
        if (response.status === 200 && response.permissao) {
          const cached = localStorage.getItem("permissoes")
          const permissoes: Permissao[] = cached ? JSON.parse(cached) : []

          if (mode === "create") {
            permissoes.push(response.permissao)
          } else if (mode === "update") {
            const idx = permissoes.findIndex(p => p.idpermissao === response.permissao.idpermissao)
            if (idx !== -1) {
              permissoes[idx] = response.permissao
            } else {
              permissoes.push(response.permissao)
            }
          }

          localStorage.setItem("permissoes", JSON.stringify(permissoes))

          libs.updateStates({
            permissoes: permissoes,
            isOpen: false
          })
        }

        libs.updateState("message", "")
      } catch {
        libs.updateStates({
          status: 500,
          message: "Falha ao cadastrar a permissão!"
        })
        await delay(2000)
        libs.updateState("message", "")
      } finally {
        libs.updateState("load", false)
      }
    },

    async loadPermissoes(force = false) {
      libs.updateState("load", true)
      try {
        const cached = localStorage.getItem("permissoes")
        if (cached) {
          try {
            const permissoesLocal = JSON.parse(cached)
            if (Array.isArray(permissoesLocal) && permissoesLocal.length > 0 && !force) {
              libs.updateState("permissoes", permissoesLocal)
              return
            }
          } catch (err) {
            console.error("Erro ao parsear cache:", err)
          }
        }

        await delay(1000)
        const permissoesApi = await findAllPermissoes()
        libs.updateState("permissoes", permissoesApi)
        localStorage.setItem("permissoes", JSON.stringify(permissoesApi))
      } catch (err) {
        console.error("Erro ao carregar permissões:", err)
        libs.updateStates({
          status: 500,
          message: "Erro ao carregar permissões"
        })
      } finally {
        libs.updateState("load", false)
      }
    },

    openModal: () => libs.updateState("isOpen", true),
    closeModal: () => libs.updateState("isOpen", false),
  }

  return (
    <Context.Provider value={{ states, libs }}>
      {children}
    </Context.Provider>
  )
}

export const usePermissoes = () => {
  const context = useContext(Context)
  if (!context) {
    throw new Error('usePermissoes deve ser usado dentro de PermissoesProvider')
  }
  return context
}

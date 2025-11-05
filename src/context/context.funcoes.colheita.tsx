'use client'

import { createContext, useContext, useState, ReactNode } from 'react'
import { delay } from '@/lib/delay'
import { createUpdateBankMocked } from '@/mock/mock.bank'
import {
  FuncaoColheita,
  StatesFuncoesColheitaContext,
  LibsFuncoesContextColheita,
  PropsFuncoesColheitaContext,
} from '@/types/types.funcoes.colheita'
import { setupStatesFuncoesColheitaContext } from '@/setups/setup.states.funcoes.colheita'

const Context = createContext<PropsFuncoesColheitaContext | undefined>(undefined)

export const FuncoesColheitaProvider = ({ children }: { children: ReactNode }) => {
  const [states, setStates] = useState<StatesFuncoesColheitaContext>(setupStatesFuncoesColheitaContext)

  const libs: LibsFuncoesContextColheita = {
    updateState: <K extends keyof StatesFuncoesColheitaContext>(
      key: K,
      value: StatesFuncoesColheitaContext[K]
    ) => {
      setStates((prev) => ({ ...prev, [key]: value }))
    },

    updateStates: (values: Partial<StatesFuncoesColheitaContext>) => {
      setStates((prev) => ({ ...prev, ...values }))
    },

    updateFuncaoColheita: function <K extends keyof FuncaoColheita>(
      key: K,
      value: FuncaoColheita[K]
    ): void {
      setStates((prev) => ({
        ...prev,
        funcao: {
          ...prev.funcao,
          [key]: value,
        },
      }))
    },

    createUpdateFuncaoColheita: async (mode: 'create' | 'update', closeModal?: () => void) => {
      libs.updateState('load', true)
      try {
        await delay()
        const response = await createUpdateBankMocked()
        libs.updateStates({
          ...response,
          load: false,
        })
        await delay(2000)
        if (response.status === 200 && closeModal) {
          closeModal()
        }
        libs.updateState('message', '')
      } catch {
        libs.updateStates({
          status: 500,
          message: 'Falha ao cadastrar a função de colheita!',
        })
        await delay(2000)
        libs.updateState('message', '')
      }
    },

    statusForVariant: (status: number): 'success' | 'warning' | 'error' | 'info' => {
      switch (status) {
        case 200:
          return 'success'
        case 400:
          return 'warning'
        case 500:
          return 'error'
        default:
          return 'info'
      }
    },

    validarFuncaoColheita: (): boolean => {
      const { funcao } = states
      if (
        funcao.funcao?.trim() === '' ||
        funcao.descricao?.trim() === ''
      ) {
        return false
      }
      return true
    },

    compararFuncaoColheita: (): boolean => {
      const { funcao, funcaoSelecionada } = states
      return (
        funcao.funcao === funcaoSelecionada.funcao &&
        funcao.descricao === funcaoSelecionada.descricao
      )
    },
  }

  return <Context.Provider value={{ states, libs }}>{children}</Context.Provider>
}

export const useFuncoesColheita = () => {
  const context = useContext(Context)
  if (!context) {
    throw new Error('useFuncoesColheita deve ser usado dentro de FuncoesColheitaProvider')
  }
  return context
}

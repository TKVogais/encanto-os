'use client'

import { createContext, useContext, useState, ReactNode } from 'react'
import { delay } from '@/lib/delay'
import { Cliente, pcClientes, scCliente, lcCLiente } from '@/types/types.clientes'
import { setupStatesClientes } from '@/setups/setup.states.clientes'
import { createUpdateAreaMocked } from '@/mock/mock.area'

const Context = createContext<pcClientes | undefined>(undefined)

export const ClientesProvider = ({ children }: { children: ReactNode }) => {
  const [states, setStates] = useState<scCliente>(setupStatesClientes)

  const libs: lcCLiente = {
    updateState: <K extends keyof scCliente>(key: K, value: scCliente[K]) => {
      setStates((prev) => ({ ...prev, [key]: value }))
    },

    updateStates: (values: Partial<scCliente>) => {
      setStates((prev) => ({ ...prev, ...values }))
    },

    updateCliente: function <K extends keyof Cliente>(key: K, value: Cliente[K]): void {
      setStates((prev) => ({
        ...prev,
        cliente: {
          ...prev.cliente,
          [key]: value,
        },
      }))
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

    createUpdateCliente: async (mode: 'create' | 'update', closeModal?: () => void) => {
      libs.updateState('load', true)
      try {
        await delay()
        const response = await createUpdateAreaMocked()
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
          message: 'Falha ao cadastrar o cliente!',
        })
        await delay(2000)
        libs.updateState('message', '')
      }
    },

    validarCliente: (): boolean => {
      const { cliente } = states
      if (
        cliente.pessoa.name?.trim() === '' ||
        cliente.pessoa.cpfcnpj?.trim() === '' ||
        cliente.fantasia?.trim() === ''
      )
        return false
      return true
    },

    compararCliente: (): boolean => {
      const { cliente, clienteSelecionado } = states
      return (
        cliente.fantasia === clienteSelecionado.fantasia &&
        cliente.desconto === clienteSelecionado.desconto &&
        cliente.icms === clienteSelecionado.icms &&
        cliente.distancia === clienteSelecionado.distancia &&
        cliente.funrural === clienteSelecionado.funrural &&
        cliente.seguro === clienteSelecionado.seguro &&
        cliente.pessoa.cpfcnpj === clienteSelecionado.pessoa.cpfcnpj
      )
    },
  }

  return <Context.Provider value={{ states, libs }}>{children}</Context.Provider>
}

export const useClientes = () => {
  const context = useContext(Context)
  if (!context) {
    throw new Error('useClientes deve ser usado dentro de ClientesProvider')
  }
  return context
}

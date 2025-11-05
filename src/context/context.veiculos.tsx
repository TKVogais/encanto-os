'use client'

import { createContext, useContext, useState, ReactNode } from "react"
import { delay } from "@/lib/delay"
import { StatesVeiculosContext, LibsVeiculosContext, PropsVeiculoContext, Veiculo } from "@/types/types.veiculos"
import { setupStatesVeiculos } from "@/setups/setup.states.veiculos"
import { createUpdateBankMocked } from "@/mock/mock.bank"

const Context = createContext<PropsVeiculoContext | undefined>(undefined)

export const VeiculosProvider = ({ children }: { children: ReactNode }) => {
  const [states, setStates] = useState<StatesVeiculosContext>(setupStatesVeiculos)

  const libs: LibsVeiculosContext = {
    updateState: <K extends keyof StatesVeiculosContext>(
      key: K,
      value: StatesVeiculosContext[K]
    ) => {
      setStates((prev) => ({ ...prev, [key]: value }))
    },

    updateStates: (values: Partial<StatesVeiculosContext>) => {
      setStates((prev) => ({ ...prev, ...values }))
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

    updateVeiculo: function <K extends keyof Veiculo>(key: K, value: Veiculo[K]): void {
      setStates((prev) => ({
        ...prev,
        veiculo: {
          ...prev.veiculo,
          [key]: value,
        },
      }))
    },

    createUpdateVeiculo: async (mode: "create" | "update", closeModal?: () => void) => {
      libs.updateState("load", true)
      try {
        await delay()
        const response = await createUpdateBankMocked()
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
          message: "Falha ao cadastrar o veículo!",
        })
        await delay(2000)
        libs.updateState("message", "")
      }
    },

    validarVeiculo: (): boolean => {
      const { veiculo } = states
      if (
        veiculo.placa.trim() === "" ||
        veiculo.proprietario.name.trim() === "" ||
        veiculo.descricao.trim() === ""
      ) {
        return false
      }
      return true
    },

    compararVeiculo: (): boolean => {
      const { veiculo, veiculoSelecionado } = states
      return (
        veiculo.idveiculo === veiculoSelecionado.idveiculo &&
        veiculo.placa === veiculoSelecionado.placa &&
        veiculo.descricao === veiculoSelecionado.descricao &&
        veiculo.anofabric === veiculoSelecionado.anofabric &&
        veiculo.rntrc === veiculoSelecionado.rntrc &&
        veiculo.tipocarroceria === veiculoSelecionado.tipocarroceria &&
        veiculo.tiporodado === veiculoSelecionado.tiporodado &&
        veiculo.capacidade === veiculoSelecionado.capacidade &&
        veiculo.proprietario.name === veiculoSelecionado.proprietario.name
      )
    },
  }

  return (
    <Context.Provider value={{ states, libs }}>
      {children}
    </Context.Provider>
  )
}

export const useVeiculos = () => {
  const context = useContext(Context)
  if (!context) {
    throw new Error("useVeiculos deve ser usado dentro de VeiculosProvider")
  }
  return context
}

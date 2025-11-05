'use client'

import { JSX } from "react"
import { Modal } from "@/components/ui/modal"
import Label from "@/components/form/Label"
import Input from "@/components/form/input/InputField"
import Button from "@/components/ui/button/Button"
import Alert from "@/components/ui/alert/Alert"
import { FaCheck, FaPlus, FaTimes } from "react-icons/fa"
import { setupCliente } from "@/setups/setup.states.clientes"
import Checkbox from "@/components/form/input/Checkbox"
import { useClientes } from "@/context/context.clientes"
import { usePerson } from "@/context/context.person"
import InputDropdownPessoas from "@/components/ui/dropdown/InputDropdownPessoas"
import { ContentModalPessoas } from "../pessoas/_modal.content"
import { setupPerson } from "@/setups/setup.states.person"

export interface ModalProps {
  isOpen: boolean
  closeModal: () => void
}

export function ModalCriarEditarClientes({ isOpen, closeModal }: ModalProps): JSX.Element {
  const { libs, states } = useClientes()
  const { states: statesPerson } = usePerson()
  const { mode, load, message } = states

  const fecharResetarModal = (): void => {
    libs.updateStates({
      clienteSelecionado: setupCliente,
      cliente: setupCliente,
      mode: "create",
    })
    closeModal()
  }
  const cadastrarPessoa = () => {
    libs.updateState("adicionarPessoa", !states.adicionarPessoa)
    libs.updateCliente("pessoa", setupPerson)
  }

  return (
    <Modal isOpen={isOpen} onClose={closeModal} showCloseButton={false}>
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
        <div className="relative flex h-[90vh] w-full max-w-[800px] flex-col overflow-hidden rounded-3xl bg-white dark:bg-gray-900">
          {/* HEADER */}
          <div className="px-6 py-5 border-b border-gray-200 dark:border-white/10">
            <div className="flex items-center justify-between">
              <h4 className="text-2xl font-semibold text-gray-800 dark:text-white/90">
                {mode === "create"
                  ? load
                    ? "Cadastrando o novo cliente..."
                    : "Cadastrar Cliente"
                  : "Atualizar dados do cliente."}
              </h4>
              <div className="h-[40px] flex items-center mt-2">
                {load ? (
                  <div className="w-7 h-7 border-[3px] border-t-transparent border-gray-500 dark:border-white/30 rounded-full animate-spin" />
                ) : (
                  message && (
                    <Alert
                      variant={libs.statusForVariant(states.status)}
                      title={states.message}
                      message=""
                      showLink={false}
                      linkHref="/"
                      linkText="Learn more"
                    />
                  )
                )}
              </div>
            </div>
            <p className="text-[16px] text-gray-500 dark:text-gray-400">
              {load
                ? "Aguarde alguns instantes..."
                : mode === "create"
                  ? "Preencha todos os campos abaixo."
                  : "Atualize os campos desejados"}
            </p>
          </div>

          {/* FORMULÁRIO */}
          <form className="flex-1 overflow-y-auto px-6 py-4">
            <div className="mb-4">
              <div className="grid grid-cols-1 gap-x-6 gap-y-5 lg:grid-cols-2">
                {/* Pessoa */}
                {!states.adicionarPessoa &&
                  <div>
                    <Label>Vincular Pessoa</Label>
                    <InputDropdownPessoas
                      value={states.cliente.pessoa}
                      onSelect={(val) => libs.updateCliente("pessoa", val)}
                      options={statesPerson.persons} />
                  </div>
                }
                <div>
                  <Label>Fantasia</Label>
                  <Input
                    name="fantasia"
                    type="text"
                    value={states.cliente.fantasia}
                    onChange={(e) =>
                      libs.updateCliente("fantasia", e.target.value)
                    }
                  />
                </div>
                {/* Dados numéricos */}
                <div>
                  <Label>Desconto (%)</Label>
                  <Input
                    name="desconto"
                    type="number"
                    value={states.cliente.desconto}
                    onChange={(e) =>
                      libs.updateCliente("desconto", Number(e.target.value))
                    }
                  />
                </div>
                <div>
                  <Label>ICMS (%)</Label>
                  <Input
                    name="icms"
                    type="number"
                    value={states.cliente.icms}
                    onChange={(e) =>
                      libs.updateCliente("icms", Number(e.target.value))
                    }
                  />
                </div>
                <div>
                  <Label>Distância (Km)</Label>
                  <Input
                    name="distancia"
                    type="number"
                    value={states.cliente.distancia}
                    onChange={(e) =>
                      libs.updateCliente("distancia", Number(e.target.value))
                    }
                  />
                </div>

                {/* Booleans */}
                <div className="col-span-2 flex flex-wrap gap-6">
                  <label className="flex items-center gap-2">
                    <Checkbox
                      checked={!!states.cliente.funrural}
                      onChange={() =>
                        libs.updateCliente(
                          "funrural",
                          states.cliente.funrural ? 0 : 1
                        )
                      }
                    />
                    <span className="text-sm">Funrural</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <Checkbox
                      checked={!!states.cliente.seguro}
                      onChange={() =>
                        libs.updateCliente(
                          "seguro",
                          states.cliente.seguro ? 0 : 1
                        )
                      }
                    />
                    <span className="text-sm">Seguro</span>
                  </label>
                  <label htmlFor="cadastrar-dados-bancarios" className="flex items-center gap-2">
                    <Checkbox checked={states.adicionarPessoa} onChange={cadastrarPessoa} />
                    <span className="text-sm">Cadastrar uma nova pessoa?</span>
                  </label>
                </div>
                <div className="col-span-2">

                </div>
                {states.adicionarPessoa && <ContentModalPessoas />}
              </div>
            </div>
          </form>

          {/* FOOTER */}
          <div className="flex items-center justify-end gap-3 border-t border-gray-200 px-6 py-4 dark:border-white/10">
            <Button
              startIcon={<FaTimes size={14} />}
              size="sm"
              variant="outline"
              onClick={fecharResetarModal}
            >
              Fechar
            </Button>

            {mode === "create"
              ? libs.validarCliente() && (
                <Button
                  startIcon={<FaPlus size={14} className="text-white" />}
                  size="sm"
                  onClick={() => {
                    if (!load) libs.createUpdateCliente("create", closeModal)
                  }}
                >
                  Cadastrar
                </Button>
              )
              : !libs.compararCliente() && (
                <Button
                  startIcon={<FaCheck size={14} className="text-white" />}
                  variant="green"
                  size="sm"
                  onClick={() => {
                    if (!load) libs.createUpdateCliente("update", closeModal)
                  }}
                >
                  Salvar Alterações
                </Button>
              )}
          </div>
        </div>
      </div>
    </Modal>
  )
}

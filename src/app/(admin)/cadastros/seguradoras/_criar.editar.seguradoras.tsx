'use client'

import { JSX } from "react"
import { Modal } from "@/components/ui/modal"
import Label from "@/components/form/Label"
import Button from "@/components/ui/button/Button"
import Alert from "@/components/ui/alert/Alert"
import { FaCheck, FaPlus, FaTimes } from "react-icons/fa"
import { setupSeguradora } from "@/setups/setup.states.seguradora"
import InputDropdownPessoas from "@/components/ui/dropdown/InputDropdownPessoas"
import { usePerson } from "@/context/context.person"
import { ContentModalPessoas } from "../pessoas/_modal.content"
import Checkbox from "@/components/form/input/Checkbox"
import { setupPerson } from "@/setups/setup.states.person"
import { useSeguradoras } from "@/context/context.seguradoras"

export interface ModalProps {
  isOpen: boolean
  closeModal: () => void
}

export function ModalCriarEditarSeguradoras({ isOpen, closeModal }: ModalProps): JSX.Element {
  const { libs, states } = useSeguradoras()
  const { states: statesPerson } = usePerson()
  const { mode, load, message } = states

  const fecharResetarModal = (): void => {
    libs.updateStates({
      seguradoraSelecionada: setupSeguradora,
      seguradora: setupSeguradora,
      mode: "create",
    })
    closeModal()
  }

  const cadastrarPessoa = () => {
    libs.updateState("adicionarPessoa", !states.adicionarPessoa)
    libs.updateSeguradora("pessoa", setupPerson)
  }

  return (
    <Modal isOpen={isOpen} onClose={closeModal} showCloseButton={false}>
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
        <div className="relative flex h-[90vh] w-full max-w-[600px] flex-col overflow-hidden rounded-3xl bg-white dark:bg-gray-900">

          {/* HEADER */}
          <div className="px-6 py-5 border-b border-gray-200 dark:border-white/10">
            <div className="flex items-center justify-between">
              <h4 className="text-2xl font-semibold text-gray-800 dark:text-white/90">
                {mode === "create"
                  ? load ? "Cadastrando seguradora..." : "Cadastrar Seguradora"
                  : "Atualizar dados da seguradora."}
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
                {!states.adicionarPessoa &&
                  <div>
                    <Label>Vincular Pessoa</Label>
                    <InputDropdownPessoas
                      value={states.seguradora.pessoa}
                      onSelect={(val) => libs.updateSeguradora("pessoa", val)}
                      options={statesPerson.persons} 
                    />
                  </div>
                }
                <div className="col-span-2">
                  <label htmlFor="cadastrar-nova-pessoa" className="flex items-center gap-2">
                    <Checkbox checked={states.adicionarPessoa} onChange={cadastrarPessoa} />
                    <span className="text-sm">Cadastrar uma nova pessoa?</span>
                  </label>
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
              ? libs.validarSeguradora() && (
                <Button
                  startIcon={<FaPlus size={14} className="text-white" />}
                  size="sm"
                  onClick={() => {
                    if (!load) libs.createUpdateSeguradora("create", fecharResetarModal)
                  }}
                >
                  Cadastrar
                </Button>
              )
              : !libs.compararSeguradora() && (
                <Button
                  startIcon={<FaCheck size={14} className="text-white" />}
                  variant="green"
                  size="sm"
                  onClick={() => {
                    if (!load) libs.createUpdateSeguradora("update", fecharResetarModal)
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

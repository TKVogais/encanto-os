'use client'

import { JSX } from "react"
import { Modal } from "@/components/ui/modal"
import Label from "@/components/form/Label"
import Input from "@/components/form/input/InputField"
import Button from "@/components/ui/button/Button"
import Alert from "@/components/ui/alert/Alert"
import { FaCheck, FaPlus, FaTimes } from "react-icons/fa"
import { useMotoristas } from "@/context/context.motoristas"
import { setupMotorista } from "@/setups/setup.states.motoristas"
import InputDropdownPessoas from "@/components/ui/dropdown/InputDropdownPessoas"
import { usePerson } from "@/context/context.person"
import { ContentModalPessoas } from "../pessoas/_modal.content"
import Checkbox from "@/components/form/input/Checkbox"
import { setupPerson } from "@/setups/setup.states.person"

export interface ModalProps {
  isOpen: boolean
  closeModal: () => void
}

export function ModalCriarEditarMotoristas({ isOpen, closeModal }: ModalProps): JSX.Element {
  const { libs, states } = useMotoristas()
  const { states: statesPerson } = usePerson()
  const { mode, load, message } = states

  const fecharResetarModal = (): void => {
    libs.updateStates({
      motoristaSelecionado: setupMotorista,
      motorista: setupMotorista,
      mode: "create",
    })
    closeModal()
  }

  const cadastrarPessoa = () => {
    libs.updateState("adicionarPessoa", !states.adicionarPessoa)
    libs.updateMotorista("pessoa", setupPerson)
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
                  ? load ? "Cadastrando motorista..." : "Cadastrar Motorista"
                  : "Atualizar dados do motorista."}
              </h4>
              <div className="h-[40px] flex items-center mt-2">
                {load ? (
                  <div className="w-7 h-7 border-[3px] border-t-transparent border-gray-500 dark:border-white/30 rounded-full animate-spin" />
                ) : (
                  (message &&
                    <Alert
                      variant={libs.statusForVariant(states.status)}
                      title={states.message}
                      message=""
                      showLink={false}
                      linkHref="/"
                      linkText="Learn more"
                    />)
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

          <form className="flex-1 overflow-y-auto px-6 py-4">
            <div className="mb-4">
              <div className="grid grid-cols-1 gap-x-6 gap-y-5 lg:grid-cols-2">
                {!states.adicionarPessoa &&
                  <div>
                    <Label>Vincular Pessoa</Label>
                    <InputDropdownPessoas
                      value={states.motorista.pessoa}
                      onSelect={(val) => libs.updateMotorista("pessoa", val)}
                      options={statesPerson.persons} />
                  </div>
                }
                <div className={states.adicionarPessoa ? "col-span-2" : ""}>
                  <Label>CNH</Label>
                  <Input
                    name="cnh"
                    type="text"
                    value={states.motorista.cnh}
                    onChange={(e) => libs.updateMotorista("cnh", e.target.value)}
                  />
                </div>
                <div className="col-span-2">
                  <label htmlFor="cadastrar-dados-bancarios" className="flex items-center gap-2">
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
              ? libs.validarMotorista() && (
                <Button
                  startIcon={<FaPlus size={14} className="text-white" />}
                  size="sm"
                  onClick={() => {
                    if (!load) libs.createUpdateMotorista("create", fecharResetarModal)
                  }}
                >
                  Cadastrar
                </Button>
              )
              : !libs.compararMotorista() && (
                <Button
                  startIcon={<FaCheck size={14} className="text-white" />}
                  variant="green"
                  size="sm"
                  onClick={() => {
                    if (!load) libs.createUpdateMotorista("update", fecharResetarModal)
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

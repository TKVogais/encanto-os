'use client'

import { JSX } from "react"
import { Modal } from "@/components/ui/modal"
import Label from "@/components/form/Label"
import Input from "@/components/form/input/InputField"
import TextArea from "@/components/form/input/TextArea"
import Button from "@/components/ui/button/Button"
import Alert from "@/components/ui/alert/Alert"
import { FaCheck, FaPlus, FaTimes } from "react-icons/fa"

import { useFuncoesColheita } from "@/context/context.funcoes.colheita"
import { setupFuncaoColheita } from "@/setups/setup.states.funcoes.colheita"

export interface ModalProps {
  isOpen: boolean
  closeModal: () => void
}

export function ModalCriarEditarFuncoesColheita({
  isOpen,
  closeModal,
}: ModalProps): JSX.Element {
  const { libs, states } = useFuncoesColheita()
  const { mode, load, message } = states

  const fecharResetarModal = (): void => {
    libs.updateStates({
      funcaoSelecionada: setupFuncaoColheita,
      funcao: setupFuncaoColheita,
      mode: "create",
    })
    closeModal()
  }

  return (
    <Modal isOpen={isOpen} onClose={closeModal} showCloseButton={false}>
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
        <div className="relative flex h-[90vh] w-full max-w-[700px] flex-col overflow-hidden rounded-3xl bg-white dark:bg-gray-900">
          {/* HEADER */}
          <div className="px-6 py-5 border-b border-gray-200 dark:border-white/10">
            <div className="flex items-center justify-between">
              <h4 className="text-2xl font-semibold text-gray-800 dark:text-white/90">
                {mode === "create"
                  ? load
                    ? "Cadastrando a nova função..."
                    : "Cadastrar Função de Colheita"
                  : "Atualizar dados da função."}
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
            <div className="mb-4 grid grid-cols-1 gap-x-6 gap-y-5 lg:grid-cols-2">
              <div className="col-span-2">
                <Label>Função</Label>
                <Input
                  name="funcao"
                  type="text"
                  value={states.funcao.funcao}
                  onChange={(e) =>
                    libs.updateFuncaoColheita("funcao", e.target.value)
                  }
                />
              </div>

              <div className="col-span-2">
                <Label>Descrição</Label>
                <TextArea
                  value={states.funcao.descricao}
                  onChange={(e) =>
                    libs.updateFuncaoColheita("descricao", e)
                  }
                />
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

            {mode === "create" ? (
              libs.validarFuncaoColheita() && (
                <Button
                  startIcon={<FaPlus size={14} className="text-white" />}
                  size="sm"
                  onClick={() => {
                    if (!load) libs.createUpdateFuncaoColheita("create", fecharResetarModal)
                  }}
                >
                  Cadastrar
                </Button>
              )
            ) : (
              !libs.compararFuncaoColheita() && (
                <Button
                  startIcon={<FaCheck size={14} className="text-white" />}
                  variant="green"
                  size="sm"
                  onClick={() => {
                    if (!load) libs.createUpdateFuncaoColheita("update", fecharResetarModal)
                  }}
                >
                  Salvar Alterações
                </Button>
              )
            )}
          </div>
        </div>
      </div>
    </Modal>
  )
}

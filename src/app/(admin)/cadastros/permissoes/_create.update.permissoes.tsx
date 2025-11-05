import { JSX } from "react"
import { Modal } from "@/components/ui/modal"
import Label from "@/components/form/Label"
import Input from "@/components/form/input/InputField"
import Button from "@/components/ui/button/Button"
import Alert from "@/components/ui/alert/Alert"
import { FaCheck, FaPlus, FaTimes } from "react-icons/fa"
import { usePermissoes } from "@/context/context.permissoes"
import { setupPermissoes } from "@/setups/setup.states.permissoes"
import { Permissao } from "@/types/types.permissoes"
import TextArea from "@/components/form/input/TextArea"

export function ModalCreateUpdatePermissoes(): JSX.Element {

  const { states, libs } = usePermissoes()
  const { mode, load, message } = states

  const handleCloseAndReset = (): void => {
    libs.updateStates({
      permissaoSelecionada: setupPermissoes,
      permissao: setupPermissoes,
      mode: "create"
    })
    libs.closeModal()
  }

  return (
    <Modal isOpen={states.isOpen} onClose={libs.closeModal} showCloseButton={false}>

      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
        <div className="relative flex h-[90vh] w-full max-w-[700px] flex-col overflow-hidden rounded-3xl bg-white dark:bg-gray-900">
          {/* HEADER */}
          <div className="px-6 py-5 border-b border-gray-200 dark:border-white/10">
            <div className="flex items-center justify-between">
              <h4 className="text-2xl font-semibold text-gray-800 dark:text-white/90">
                {mode === "create"
                  ? load ? "Adicionando a nova permissão..." : "Adicionar Permissão"
                  : "Atualizar dados da Permissão"}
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
          {/* FORMULÁRIO */}
          <form className="flex-1 overflow-y-auto px-6 py-4">
            <div className="mb-5">
              <div className="grid grid-cols-1 gap-x-6 gap-y-5 lg:grid-cols-2">
                <div className="col-span-2">
                  <Label>Permissão</Label>
                  <Input
                    name="title"
                    type="text"
                    value={states.permissao.permissao}
                    onChange={(e) => libs.updatePermissao("permissao", e.target.value)}
                  />
                </div>
                <div className="col-span-2">
                  <Label>Descrição</Label>
                  <TextArea
                    value={states.permissao.descricao}
                    onChange={(e) => libs.updatePermissao("descricao", e)}
                    rows={6}
                  />
                </div>
              </div>
            </div>
          </form>

          {/* FOOTER */}
          <div className="flex items-center justify-end gap-3 border-t border-gray-200 px-6 py-4 dark:border-white/10">
            <Button
              startIcon={<FaTimes size={14} />}
              size="sm"
              variant="outline"
              onClick={handleCloseAndReset}
            >
              Fechar
            </Button>

            {mode === "create"
              ? !verifyPermissao(states.permissao) && (
                <Button
                  startIcon={<FaPlus size={14} className="text-white" />}
                  size="sm"
                  onClick={() => {
                    if (!load) libs.createUpdatePermissao("create", handleCloseAndReset)
                  }}
                >
                  Cadastrar
                </Button>
              )
              : verifyUpdatePermissao(states.permissao, states.permissaoSelecionada) && (
                <Button
                  startIcon={<FaCheck size={14} className="text-white" />}
                  variant="green"
                  size="sm"
                  onClick={() => {
                    if (!load) libs.createUpdatePermissao("update", handleCloseAndReset)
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

function verifyPermissao(permissao: Permissao): boolean {
  return (
    !permissao.permissao?.trim() ||
    !permissao.descricao?.trim()
  )
}

function verifyUpdatePermissao(permissao: Permissao, permissaoSelecionada: Permissao): boolean {
  return (
    permissao.permissao?.trim() !== permissaoSelecionada.permissao?.trim() ||
    permissao.descricao?.trim() !== permissaoSelecionada.descricao?.trim()
  )
}
import { JSX } from "react"
import { Modal } from "@/components/ui/modal"
import Button from "@/components/ui/button/Button"
import Alert from "@/components/ui/alert/Alert"
import { FaCheck, FaPlus, FaTimes } from "react-icons/fa"
import { useLotes } from "@/context/context.lotes"
import { setupLote } from "@/setups/setup.states.lotes"
import { ContentModalLotes } from "./_content.modal"

export function ModalCriarEditarLotes(): JSX.Element {

  const { libs, states } = useLotes()
  const { mode, load, message } = states

  const fecharResetarModal = (): void => {
    libs.updateStates({
      loteSelecionado: setupLote,
      lote: setupLote,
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
                  ? load ? "Cadastrando o novo lote..." : "Cadastrar Lote"
                  : "Atualizar dados do lote."}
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
            <div className="mb-4">
              <div className="grid grid-cols-1 gap-x-6 gap-y-5 lg:grid-cols-2">
                <ContentModalLotes />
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
              ? libs.validarLote() && (
                <Button
                  startIcon={<FaPlus size={14} className="text-white" />}
                  size="sm"
                  onClick={() => {
                    if (!load) libs.createUpdateLote("create", fecharResetarModal)
                  }}
                >
                  Cadastrar
                </Button>
              )
              : !libs.compararLote() && (
                <Button
                  startIcon={<FaCheck size={14} className="text-white" />}
                  variant="green"
                  size="sm"
                  onClick={() => {
                    if (!load) libs.createUpdateLote("update", fecharResetarModal)
                  }}
                >
                  Salvar Alterações
                </Button>
              )}
          </div>
        </div >
      </div >
    </Modal >
  )
}

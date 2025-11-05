import { JSX } from "react"
import { Modal } from "@/components/ui/modal"
import Button from "@/components/ui/button/Button"
import Alert from "@/components/ui/alert/Alert"
import { FaCheck, FaPlus, FaTimes } from "react-icons/fa"
import { usePerson } from "@/context/context.person"
import { setupPerson } from "@/setups/setup.states.person"
import { ContentModalPessoas } from "./_modal.content"

export function ModalCreateUpdateBank(): JSX.Element {

  const { states: statesPerson, libs: libsPerson } = usePerson()
  const { mode, load, message } = statesPerson

  const handleCloseAndReset = (): void => {
    libsPerson.updateStates({
      selectedPerson: setupPerson,
      person: setupPerson,
      mode: "create",
      databank: false
    })
    libsPerson.closeModal()
  }

  return (
    <Modal isOpen={statesPerson.isOpen} onClose={libsPerson.closeModal} showCloseButton={false}>
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
        <div className="relative flex h-[90vh] w-full max-w-[700px] flex-col overflow-hidden rounded-3xl bg-white dark:bg-gray-900">
          {/* HEADER */}
          <div className="px-6 py-5 border-b border-gray-200 dark:border-white/10">
            <div className="flex items-center justify-between">
              <h4 className="text-2xl font-semibold text-gray-800 dark:text-white/90">
                {mode === "create"
                  ? load ? "Cadastrando a nova pessoa..." : "Cadastrar Pessoa"
                  : "Atualizar dados da pessoa."}
              </h4>
              <div className="h-[40px] flex items-center mt-2">
                {load ? (
                  <div className="w-7 h-7 border-[3px] border-t-transparent border-gray-500 dark:border-white/30 rounded-full animate-spin" />
                ) : (
                  (message &&
                    <Alert
                      variant={libsPerson.statusForVariant(statesPerson.status)}
                      title={statesPerson.message}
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
                <ContentModalPessoas />
              </div>
            </div>
          </form>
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
              ? libsPerson.isButtonDisabledPessoas() && (
                <Button
                  startIcon={<FaPlus size={14} className="text-white" />}
                  size="sm"
                  onClick={() => {
                    if (!load) libsPerson.createUpdatePerson("create", handleCloseAndReset)
                  }}
                >
                  Cadastrar
                </Button>
              )
              : !libsPerson.compararPessoas() && (
                <Button
                  startIcon={<FaCheck size={14} className="text-white" />}
                  variant="green"
                  size="sm"
                  onClick={() => {
                    if (!load) libsPerson.createUpdatePerson("update", handleCloseAndReset)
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

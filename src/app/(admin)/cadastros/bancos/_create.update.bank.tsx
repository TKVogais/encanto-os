import { JSX } from "react"
import { Modal } from "@/components/ui/modal"
import Label from "@/components/form/Label"
import Input from "@/components/form/input/InputField"
import Button from "@/components/ui/button/Button"
import Alert from "@/components/ui/alert/Alert"
import { FaCheck, FaPlus, FaTimes } from "react-icons/fa"
import { useBank } from "@/context/context.banks"
import { Bank } from "@/types/types.bank"
import { setupBank } from "@/setups/setup.states.bank"
import Image from "next/image"

export function ModalCreateUpdateBank(): JSX.Element {

  const { states, libs } = useBank()
  const { mode, load, message } = states

  const handleCloseAndReset = (): void => {
    libs.updateStates({
      selectedBank: setupBank,
      bank: setupBank,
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
                  ? load ? "Adicionando o novo banco..." : "Adicionar Banco"
                  : "Atualizar dados do banco"}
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
              <h5 className="mb-5 text-lg font-medium text-gray-800 dark:text-white/90">Dados Cadastrais</h5>
              <div className="grid grid-cols-1 gap-x-6 gap-y-5 lg:grid-cols-2">
                <div>
                  <Label>Banco</Label>
                  <Input
                    name="title"
                    type="text"
                    value={states.bank.banco}
                    onChange={(e) => libs.updateBank("banco", e.target.value)}
                  />
                </div>
                <div>
                  <Label>Código</Label>
                  <Input
                    name="title"
                    type="text"
                    value={states.bank.codigo}
                    onChange={(e) => libs.updateBank("codigo", e.target.value)}
                  />
                </div>
                <div>
                  <Label>CNPJ</Label>
                  <Input
                    name="title"
                    type="text"
                    value={states.bank.cnpj}
                    onChange={(e) => libs.updateBank("cnpj", e.target.value)}
                  />
                </div>
                <div>
                  <Label>URL da Imagem</Label>
                  <Input
                    name="title"
                    type="text"
                    value={states.bank.urlimage}
                    onChange={(e) => libs.updateBank("urlimage", e.target.value)}
                  />
                </div>
                {states.bank.urlimage && (
                  <div className="mt-4 flex justify-center items-center col-span-2">
                    <Image
                      src={states.bank.urlimage}
                      alt="Pré-visualização"
                      width={128} // equivalente a w-32
                      height={128} // equivalente a h-32
                      className="object-contain border rounded-full shadow-sm dark:border-white/10"
                    />
                  </div>
                )}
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
              ? !verifyBank(states.bank) && (
                <Button
                  startIcon={<FaPlus size={14} className="text-white" />}
                  size="sm"
                  onClick={() => {
                    if (!load) libs.createUpdateBank("create", handleCloseAndReset)
                  }}
                >
                  Cadastrar
                </Button>
              )
              : verifyUpdateBank(states.bank, states.selectedBank) && (
                <Button
                  startIcon={<FaCheck size={14} className="text-white" />}
                  variant="green"
                  size="sm"
                  onClick={() => {
                    if (!load) libs.createUpdateBank("update", handleCloseAndReset)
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

function verifyBank(bank: Bank): boolean {
  return (
    !bank.cnpj?.trim() ||
    !bank.codigo?.trim() ||
    !bank.banco?.trim() ||
    !bank.urlimage.trim()
  )
}

function verifyUpdateBank(bank: Bank, selectedBank: Bank): boolean {
  return (
    bank.cnpj?.trim() !== selectedBank.cnpj.trim() ||
    bank.codigo?.trim() !== selectedBank.codigo?.trim() ||
    bank.banco?.trim() !== selectedBank.banco?.trim() ||
    bank.urlimage.trim() !== selectedBank.urlimage.trim()
  )
}
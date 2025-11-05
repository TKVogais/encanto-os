'use client'

import { JSX } from "react"
import { Modal } from "@/components/ui/modal"
import Label from "@/components/form/Label"
import Input from "@/components/form/input/InputField"
import Button from "@/components/ui/button/Button"
import Alert from "@/components/ui/alert/Alert"
import { FaCheck, FaPlus, FaTimes } from "react-icons/fa"
import { useFitas } from "@/context/context.fitas"
import { setupFita } from "@/setups/setup.states.fitas"

export function ModalCriarEditarFitas(): JSX.Element {
  const { libs: libsFitas, states: statesFitas } = useFitas()
  const { mode, load, message } = statesFitas

  const handleCloseAndReset = (): void => {
    libsFitas.updateStates({
      fitaSelecionada: setupFita,
      fita: setupFita,
      mode: "create",
    })
    libsFitas.closeModal()
  }

  return (
    <Modal isOpen={statesFitas.isOpen} onClose={libsFitas.closeModal} showCloseButton={false}>
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
        <div className="relative flex h-[90vh] w-full max-w-[700px] flex-col overflow-hidden rounded-3xl bg-white dark:bg-gray-900">

          {/* HEADER */}
          <div className="px-6 py-5 border-b border-gray-200 dark:border-white/10">
            <div className="flex items-center justify-between">
              <h4 className="text-2xl font-semibold text-gray-800 dark:text-white/90">
                {mode === "create"
                  ? load
                    ? "Cadastrando a nova fita..."
                    : "Cadastrar Fita"
                  : "Atualizar dados da fita"}
              </h4>

              <div className="h-[40px] flex items-center mt-2">
                {load ? (
                  <div className="w-7 h-7 border-[3px] border-t-transparent border-gray-500 dark:border-white/30 rounded-full animate-spin" />
                ) : (
                  message && (
                    <Alert
                      variant={libsFitas.statusForVariant(statesFitas.status)}
                      title={statesFitas.message}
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
              <h5 className="mb-5 text-lg font-medium text-gray-800 dark:text-white/90">Dados da Fita</h5>

              <div className="grid grid-cols-1 gap-x-6 gap-y-5 lg:grid-cols-2">
                <div>
                  <Label>Fita</Label>
                  <Input
                    name="fita"
                    type="text"
                    value={statesFitas.fita.fita || ""}
                    onChange={(e) => libsFitas.updateFita("fita", e.target.value)}
                  />
                </div>

                <div>
                  <Label>Cor (Hex)</Label>
                  <Input
                    name="hex"
                    type="text"
                    placeholder="#RRGGBB"
                    value={statesFitas.fita.hex || ""}
                    onChange={(e) => libsFitas.updateFita("hex", e.target.value)}
                  />
                </div>

                {statesFitas.fita.hex && (
                  <div className="mt-4 flex justify-center items-center col-span-2">
                    <div
                      className="w-32 h-32 border rounded-full shadow-sm dark:border-white/10"
                      style={{ backgroundColor: statesFitas.fita.hex }}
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
              ? libsFitas.validarFita() && (
                <Button
                  startIcon={<FaPlus size={14} className="text-white" />}
                  size="sm"
                  onClick={() => {
                    if (!load) libsFitas.createUpdateFita("create")
                  }}
                >
                  Cadastrar
                </Button>
              )
              : !libsFitas.compararFita() && (
                <Button
                  startIcon={<FaCheck size={14} className="text-white" />}
                  variant="green"
                  size="sm"
                  onClick={() => {
                    if (!load) libsFitas.createUpdateFita("update")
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

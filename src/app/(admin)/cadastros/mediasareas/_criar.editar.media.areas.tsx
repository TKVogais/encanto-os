'use client'

import { JSX, useEffect } from "react"
import { Modal } from "@/components/ui/modal"
import Label from "@/components/form/Label"
import Input from "@/components/form/input/InputField"
import Button from "@/components/ui/button/Button"
import Alert from "@/components/ui/alert/Alert"
import { FaCheck, FaPlus, FaTimes } from "react-icons/fa"
import { useMediasAreas } from "@/context/context.mediasareas"
import InputDropdownGeneric from "@/components/ui/dropdown/DropdownObj"
import { useAreas } from "@/context/context.area"
import { setupMediaArea } from "@/setups/setup.state.mediasareas"

export function ModalCriarEditarMediasAreas(): JSX.Element {
  const { libs: libsMediasAreas, states: statesMediasAreas } = useMediasAreas()
  const { libs: libsAreas, states: statesAreas } = useAreas()
  const { mode, load, message } = statesMediasAreas



  useEffect(() => {
    const loadAreas = async () => {
      await libsAreas.loadAreas(false)
    }
    loadAreas()
  }, [])

  const fecharResetarModal = (): void => {
    libsMediasAreas.updateStates({
      mediaAreaSelecionada: setupMediaArea,
      mediaArea: setupMediaArea,
      mode: "create"
    })
    libsMediasAreas.closeModal()
  }

  return (
    <Modal isOpen={statesMediasAreas.isOpen} onClose={libsMediasAreas.closeModal} showCloseButton={false}>
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
        <div className="relative flex h-[90vh] w-full max-w-[700px] flex-col overflow-hidden rounded-3xl bg-white dark:bg-gray-900">

          {/* HEADER */}
          <div className="px-6 py-5 border-b border-gray-200 dark:border-white/10">

            <div className="flex items-center justify-between">
              <h4 className="text-2xl font-semibold text-gray-800 dark:text-white/90">
                {mode === "create"
                  ? load ? "Cadastrando nova média..." : "Cadastrar Média de Área"
                  : "Atualizar Média de Área"}
              </h4>
              <div className="h-[40px] flex items-center mt-2">
                {load ? (
                  <div className="w-7 h-7 border-[3px] border-t-transparent border-gray-500 dark:border-white/30 rounded-full animate-spin" />
                ) : (
                  message && (
                    <Alert
                      variant={libsMediasAreas.statusForVariant(statesMediasAreas.status)}
                      title={statesMediasAreas.message}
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
                  : "Atualize os campos desejados."}
            </p>
          </div>

          {/* FORMULÁRIO */}
          <form className="flex-1 overflow-y-auto px-6 py-4">
            <div className="mb-4">
              <div className="grid grid-cols-1 gap-x-6 gap-y-5 lg:grid-cols-2">

                <div className="col-span-2">
                  <Label>Área</Label>
                  <InputDropdownGeneric
                    value={statesMediasAreas.mediaArea.area?.area || ""}
                    labelKey="area"
                    options={statesAreas.areas}
                    onSelect={(val) => libsMediasAreas.updateMediaArea("area", val)}
                  />
                </div>

                <div>
                  <Label>Média</Label>
                  <Input
                    name="media"
                    type="number"
                    value={statesMediasAreas.mediaArea.media || 0}
                    onChange={(e) => libsMediasAreas.updateMediaArea("media", Number(e.target.value))}
                  />
                </div>

                <div>
                  <Label>Status</Label>
                  <InputDropdownGeneric
                    value={
                      statesMediasAreas.mediaArea.status
                        ? statesMediasAreas.mediaArea.status === "S"
                          ? "Ativada"
                          : "Desativada"
                        : ""
                    }
                    labelKey="label"
                    options={[
                      ...(statesMediasAreas.mode === "update"
                        ? [{ label: "Ativar", value: "S" }]
                        : []),
                      { label: "Desativar", value: "NS" },
                    ]}
                    onSelect={(val) => libsMediasAreas.updateMediaArea("status", val.value)}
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
              onClick={fecharResetarModal}
            >
              Fechar
            </Button>

            {mode === "create"
              ? libsMediasAreas.validarMediaArea() && (
                <Button
                  startIcon={<FaPlus size={14} className="text-white" />}
                  size="sm"
                  onClick={() => {
                    if (!load) libsMediasAreas.createUpdateMediaArea("create")
                  }}
                >
                  Cadastrar
                </Button>
              )
              : !libsMediasAreas.compararMediaArea() && (
                <Button
                  startIcon={<FaCheck size={14} className="text-white" />}
                  variant="green"
                  size="sm"
                  onClick={() => {
                    if (!load) libsMediasAreas.createUpdateMediaArea("update")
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

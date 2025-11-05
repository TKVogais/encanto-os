'use client'

import { JSX, useEffect } from "react"
import { Modal } from "@/components/ui/modal"
import Label from "@/components/form/Label"
import Input from "@/components/form/input/InputField"
import Button from "@/components/ui/button/Button"
import Alert from "@/components/ui/alert/Alert"
import { FaCheck, FaPlus, FaTimes } from "react-icons/fa"
import { useAreas } from "@/context/context.area"
import { setupArea } from "@/setups/setup.states.areas"
import InputDropdownGeneric from "@/components/ui/dropdown/DropdownObj"
import { useLotes } from "@/context/context.lotes"
import { ContentModalLotes } from "../lotes/_content.modal"

export function ModalCriarEditarAreas(): JSX.Element {
  const { libs: libsAreas, states: statesAreas } = useAreas()
  const { libs: libsLotes, states: statesLotes } = useLotes()
  const { mode, load, message } = statesAreas

  useEffect(() => {
    const loadLotes = async () => {
      await libsLotes.loadLotes(false)
    }
    loadLotes()
  }, [])

  const fecharResetarModal = (): void => {
    libsAreas.updateStates({
      areaSelecionada: setupArea,
      area: setupArea,
      mode: "create"
    })
    libsAreas.closeModal()
  }

  return (
    <Modal isOpen={statesAreas.isOpen} onClose={libsAreas.closeModal} showCloseButton={false}>
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
        <div className="relative flex h-[90vh] w-full max-w-[700px] flex-col overflow-hidden rounded-3xl bg-white dark:bg-gray-900">

          {/* HEADER */}
          <div className="px-6 py-5 border-b border-gray-200 dark:border-white/10">
            <div className="flex items-center justify-between">
              <h4 className="text-2xl font-semibold text-gray-800 dark:text-white/90">
                {mode === "create"
                  ? load ? "Cadastrando a nova área..." : "Cadastrar Área"
                  : "Atualizar dados da área."}
              </h4>
              <div className="h-[40px] flex items-center mt-2">
                {load ? (
                  <div className="w-7 h-7 border-[3px] border-t-transparent border-gray-500 dark:border-white/30 rounded-full animate-spin" />
                ) : (
                  (message &&
                    <Alert
                      variant={libsAreas.statusForVariant(statesAreas.status)}
                      title={statesAreas.message}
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

                <div className="col-span-2">
                  <Label>Nome da Área</Label>
                  <Input
                    name="area"
                    type="text"
                    value={statesAreas?.area?.area || ""}
                    onChange={(e) => libsAreas.updateArea("area", e.target.value)}
                  />
                </div>

                <div>
                  <Label>Hectares</Label>
                  <Input
                    name="hect"
                    type="number"
                    value={statesAreas.area.hect || 0}
                    onChange={(e) => libsAreas.updateArea("hect", Number(e.target.value))}
                  />
                </div>

                <div>
                  <Label>Hectares Plantados</Label>
                  <Input
                    name="hectplant"
                    type="number"
                    value={statesAreas.area.hectplant || 0}
                    onChange={(e) => libsAreas.updateArea("hectplant", Number(e.target.value))}
                  />
                </div>

                <div>
                  <Label>Número de Plantas</Label>
                  <Input
                    name="plantas"
                    type="number"
                    value={statesAreas.area.plantas || 0}
                    onChange={(e) => libsAreas.updateArea("plantas", Number(e.target.value))}
                  />
                </div>

                {!statesAreas.adicionarLote &&
                  <div>
                    <Label>Lote</Label>
                    <InputDropdownGeneric
                      value={statesAreas?.area?.lote?.lote || ""}
                      labelKey="lote"
                      options={statesLotes?.lotes} 
                      onSelect={(val) => libsAreas.updateArea("lote", val)}
                    />

                  </div>
                }
                {/* <div className="col-span-2">
                  <label htmlFor="cadastrar-dados-bancarios" className="flex items-center gap-2">
                    <Checkbox checked={statesAreas.adicionarLote} onChange={cadastrarLote} />
                    <span className="text-sm">Cadastrar um novo lote?</span>
                  </label>
                </div> */}
                {statesAreas.adicionarLote && <ContentModalLotes />}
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
              ? libsAreas.validarArea() && (
                <Button
                  startIcon={<FaPlus size={14} className="text-white" />}
                  size="sm"
                  onClick={() => {
                    if (!load) libsAreas.createUpdateArea("create", statesLotes.lote)
                  }}
                >
                  Cadastrar
                </Button>
              )
              : !libsAreas.compararArea() && (
                <Button
                  startIcon={<FaCheck size={14} className="text-white" />}
                  variant="green"
                  size="sm"
                  onClick={() => {
                    if (!load) libsAreas.createUpdateArea("update", statesLotes.lote)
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

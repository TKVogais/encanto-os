'use client'

import { JSX, useEffect } from "react";
import { Modal } from "@/components/ui/modal";
import Label from "@/components/form/Label";
import Input from "@/components/form/input/InputField";
import Button from "@/components/ui/button/Button";
import Alert from "@/components/ui/alert/Alert";
import { FaCheck, FaPlus, FaTimes } from "react-icons/fa";
import { useColheitas } from "@/context/context.colheita";
import { setupColheita } from "@/setups/setup.states.colheitas";
import InputDropdownGeneric from "@/components/ui/dropdown/DropdownObj";
import { useAreas } from "@/context/context.area";
import { setupArea } from "@/setups/setup.states.areas";
import Checkbox from "@/components/form/input/Checkbox";
import DatePicker from "@/components/form/date-picker";
import { Area } from "@/types/types.areas";

export function ModalCriarEditarColheitas(): JSX.Element {
  const { libs: libsColheitas, states: statesColheitas } = useColheitas();
  const { states: statesAreas, libs: libsAreas } = useAreas();
  const { mode, load, message } = statesColheitas;

  useEffect(() => {
    const loadAreas = async ()=>{
      libsAreas.loadAreas(false);
    }
    loadAreas()
    
  }, []);

  const fecharResetarModal = (): void => {
    libsColheitas.updateStates({
      colheitaSelecionada: setupColheita,
      colheita: setupColheita,
      mode: "create",
    });
    libsColheitas.closeModal();
  };

  const cadastrarArea = () => {
    libsColheitas.updateState("adicionarArea", !statesColheitas.adicionarArea);
    libsColheitas.updateColheita("area", setupArea);
  };

  return (
    <Modal isOpen={statesColheitas.isOpen} onClose={libsColheitas.closeModal} showCloseButton={false}>
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
        <div className="relative flex h-[90vh] w-full max-w-[700px] flex-col overflow-hidden rounded-3xl bg-white dark:bg-gray-900">
          <div className="px-6 py-5 border-b border-gray-200 dark:border-white/10">
            <div className="flex items-center justify-between">
              <h4 className="text-2xl font-semibold text-gray-800 dark:text-white/90">
                {mode === "create"
                  ? load ? "Cadastrando a nova colheita..." : "Cadastrar Colheita"
                  : "Atualizar dados da colheita."}
              </h4>
              <div className="h-[40px] flex items-center mt-2">
                {load ? (
                  <div className="w-7 h-7 border-[3px] border-t-transparent border-gray-500 dark:border-white/30 rounded-full animate-spin" />
                ) : (
                  (message &&
                    <Alert
                      variant={libsColheitas.statusForVariant(statesColheitas.status)}
                      title={statesColheitas.message}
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
                <div>
                  <DatePicker
                    id="datacolheita"
                    label="Data da Colheita"
                    value={statesColheitas.colheita.data ? new Date(statesColheitas.colheita.data) : undefined}
                    onChange={(dates) => {
                      if (dates.length > 0) {
                        libsColheitas.getMouthYear(dates[0])
                      }
                    }}
                  />
                </div>
                <div>
                  <Label>Mês</Label>
                  <Input
                    name="mes"
                    type="number"
                    value={statesColheitas.colheita.mes || 0}
                    disabled
                    onChange={() => { }}
                  />
                </div>

                <div>
                  <Label>Ano</Label>
                  <Input
                    name="ano"
                    type="number"
                    disabled
                    value={statesColheitas.colheita.ano || 0}
                    onChange={() => { }}
                  />
                </div>

                <div>
                  <Label>Semana</Label>
                  <Input
                    disabled
                    name="semana"
                    type="number"
                    value={statesColheitas.colheita.semana || 0}
                    onChange={() => { }}
                  />
                </div>

                <div>
                  <Label>Caixas Embaladas</Label>
                  <Input
                    name="cxs"
                    type="number"
                    value={statesColheitas.colheita.cxs || 0}
                    onChange={(e) => libsColheitas.genDataValues(Number(e.target.value), "cxs")}
                  />
                </div>

                <div>
                  <Label>Cachos Colhidos</Label>
                  <Input
                    name="cachos"
                    type="number"
                    value={statesColheitas.colheita.cachos || 0}
                   onChange={(e) => libsColheitas.genDataValues(Number(e.target.value), "cachos")}
                  />
                </div>

                <div>
                  <Label>Peso/Caixa (Kg)</Label>
                  <Input
                    name="pesocx"
                    type="number"
                    value={statesColheitas.colheita.pesocx || 0}
                    onChange={(e) => libsColheitas.genDataValues(Number(e.target.value), "pesocx")}
                  />
                </div>

                <div>
                  <Label>Kg Colhidos</Label>
                  <Input
                    name="kgcolhidos"
                    type="number"
                    disabled
                    value={statesColheitas.colheita.kgcolhidos || 0}
                    onChange={()=>{}}
                  />
                </div>

                <div>
                  <Label>Média</Label>
                  <Input
                    name="media"
                    type="number"
                    disabled
                    value={statesColheitas.colheita.media || 0}
                    onChange={()=>{}}
                  />
                </div>

                <div>
                  <Label>Área</Label>
                  <InputDropdownGeneric
                    value={statesColheitas.colheita.area?.area || ""}
                    labelKey={"area"}
                    options={statesAreas?.areas || []}
                    onSelect={(val: Area) => libsColheitas.updateColheita("area", val)}
                  />
                </div>

                {!statesColheitas.adicionarArea && (
                  <div className="col-span-2">
                    <label className="flex items-center gap-2">
                      <Checkbox checked={statesColheitas.adicionarArea} onChange={cadastrarArea} />
                      <span className="text-sm">Cadastrar nova área?</span>
                    </label>
                  </div>
                )}

                {statesColheitas.adicionarArea && (
                  <div className="col-span-2">
                    {/* aqui você pode renderizar um subform para criar área (reuso do ContentModalLotes) */}
                  </div>
                )}

              </div>
            </div>
          </form>

          <div className="flex items-center justify-end gap-3 border-t border-gray-200 px-6 py-4 dark:border-white/10">
            <Button startIcon={<FaTimes size={14} />} size="sm" variant="outline" onClick={fecharResetarModal}>Fechar</Button>

            {mode === "create"
              ? libsColheitas.validarColheita() && (
                <Button startIcon={<FaPlus size={14} className="text-white" />} size="sm" onClick={() => { if (!load) libsColheitas.createUpdateColheita("create", statesColheitas.colheita.area) }}>
                  Cadastrar
                </Button>
              )
              : !libsColheitas.compararColheita() && (
                <Button startIcon={<FaCheck size={14} className="text-white" />} variant="green" size="sm" onClick={() => { if (!load) libsColheitas.createUpdateColheita("update", statesColheitas.colheita.area) }}>
                  Salvar Alterações
                </Button>
              )}
          </div>
        </div>
      </div>
    </Modal>
  );
}

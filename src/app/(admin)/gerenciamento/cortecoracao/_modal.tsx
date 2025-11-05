'use client'

import { JSX, useEffect } from "react"
import { Modal } from "@/components/ui/modal"
import Label from "@/components/form/Label"
import Input from "@/components/form/input/InputField"
import Button from "@/components/ui/button/Button"
import Alert from "@/components/ui/alert/Alert"
import { FaCheck, FaPlus, FaTimes } from "react-icons/fa"
import InputDropdownGeneric from "@/components/ui/dropdown/DropdownObj"
import { useAreas } from "@/context/context.area"
import { useFitas } from "@/context/context.fitas"
import { setupCorteCoracao, setupPrevisao } from "@/setups/setup.states.cortecoracao"
import { useCorteCoracoes } from "@/context/context.corte.coracao"
import DatePicker from "@/components/form/date-picker"
import { useMediasAreas } from "@/context/context.mediasareas"

export function ModalCorteCoracao(): JSX.Element {
   const { libs: libsMedias } = useMediasAreas()
   const { libs: libsCorte, states: statesCorte } = useCorteCoracoes()
   const { libs: libsAreas } = useAreas()
   const { libs: libsFitas } = useFitas()
   const { mode, load, message } = statesCorte

   useEffect(() => {
      const loadData = async () => {
         await Promise.all([
            libsAreas.loadAreas(false),
            libsFitas.loadFitas(false),
            libsMedias.loadMediasAreas(false)
         ])
      }
      loadData()
      
   }, [])

   const fecharResetarModal = (): void => {
      libsCorte.updateStates({
         corteCoracao: setupCorteCoracao,
         mode: "create",
         previsao: setupPrevisao,
         media: 0
      })
      libsCorte.closeModal()
   }

   return (
      <Modal isOpen={statesCorte.isOpen} onClose={libsCorte.closeModal} showCloseButton={false}>
         <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
            <div className="relative flex h-[90vh] w-full max-w-[700px] flex-col overflow-hidden rounded-3xl bg-white dark:bg-gray-900">

               {/* HEADER */}
               <div className="px-6 py-5 border-b border-gray-200 dark:border-white/10">
                  <div className="flex items-center justify-between">
                     <h4 className="text-2xl font-semibold text-gray-800 dark:text-white/90">
                        {mode === "create"
                           ? load ? "Cadastrando corte de corações..." : "Cadastrar Corte de Corações"
                           : "Atualizar dados do corte de corações."}
                     </h4>
                     <div className="h-[40px] flex items-center mt-2">
                        {load ? (
                           <div className="w-7 h-7 border-[3px] border-t-transparent border-gray-500 dark:border-white/30 rounded-full animate-spin" />
                        ) : (
                           (message &&
                              <Alert
                                 variant={libsCorte.statusForVariant(statesCorte.status)}
                                 title={statesCorte.message}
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
                           : "Atualize os campos desejados."}
                  </p>
                  {statesCorte.cortesAgregados.length > 0 &&
                     <p className="text-[16px] text-gray-500 dark:text-gray-400">
                        {`Cortes de corações adicionados: ${statesCorte.cortesAgregados.length}`}
                     </p>
                  }

               </div>
               {/* {statesCorte.modeModal === "form" && <FormLayoutCorte />} */}
               <FormLayoutCorte />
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
                     <>
                        {libsCorte.validarCorte() && (
                           <Button
                              startIcon={<FaPlus size={14} className="text-white" />}
                              size="sm"
                              variant="orange"
                              onClick={() => {
                                 if (!load) libsCorte.agregarCortes();
                              }}
                           >
                              Agregar
                           </Button>
                        )}

                        {statesCorte.cortesAgregados.length > 0 && (
                           <Button
                              startIcon={<FaPlus size={14} className="text-white" />}
                              size="sm"
                              onClick={() => {
                                 if (!load) libsCorte.createUpdateCorte("create");
                              }}
                           >
                              Cadastrar
                           </Button>
                        )}
                     </>
                  ) : (
                     !libsCorte.compararCorte() && (
                        <Button
                           startIcon={<FaCheck size={14} className="text-white" />}
                           variant="green"
                           size="sm"
                           onClick={() => {
                              if (!load) libsCorte.createUpdateCorte("update");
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

const FormLayoutCorte = () => {

   const { states: statesMedias } = useMediasAreas()
   const { libs: libsCorte, states: statesCorte } = useCorteCoracoes()
   const { states: statesAreas } = useAreas()
   const { states: statesFitas } = useFitas()


   return (
      <>
         {/* FORMULÁRIO */}
         <form className="flex-1 overflow-y-auto px-6 py-4">
            <div className="mb-4">
               <div className="grid grid-cols-1 gap-x-6 gap-y-5 lg:grid-cols-2">

                  <div>
                     <DatePicker
                        id="datacorte"
                        label="Data do Corte"
                        value={statesCorte.corteCoracao.datacorte ? new Date(statesCorte.corteCoracao.datacorte) : undefined}
                        onChange={(dates) => {
                           if (dates.length > 0) {
                              libsCorte.calcularDataPrevisao(dates[0])
                           }
                        }}
                     />
                  </div>

                  <div>
                     <Label>Área</Label>
                     <InputDropdownGeneric
                        value={statesCorte.corteCoracao.area?.area || ""}
                        labelKey={"area"}
                        options={statesAreas.areas}
                        onSelect={(val) => {
                           libsCorte.updateCorte("area", val)
                           const media = statesMedias.mediasAreas.find(m => m.area.area === val.area)?.media
                           libsCorte.calcularPrevisao(Number(media), "media")
                        }}

                     />
                  </div>

                  <div>
                     <Label>Fita</Label>
                     <InputDropdownGeneric
                        value={statesCorte.corteCoracao.fita?.fita || ""}
                        labelKey={"fita"}
                        options={statesFitas.fitas}
                        onSelect={(val) => libsCorte.updateCorte("fita", val)}
                     />
                  </div>

                  <div>
                     <Label>Média da Área</Label>
                     <InputDropdownGeneric
                        value={statesCorte.media.toString() || ""}
                        labelKey={"label"} // <- mostra o campo "label" que criamos
                        options={statesMedias.mediasAreas
                           // 🔹 Filtra pelo status
                           .filter(m => m.status === "S")
                           // 🔹 Filtra pela área, se houver uma selecionada
                           .filter(m => {
                              if (statesCorte.corteCoracao.area?.area) {
                                 return m.area.area === statesCorte.corteCoracao.area?.area
                              }
                              return true // se não houver área selecionada, mantém todas
                           })
                           // 🔹 Mapeia para o formato desejado
                           .map(m => ({
                              ...m,
                              label: `${m.area.area} — ${m.media} Kg`
                           }))
                        }
                        onSelect={(val) => {
                           libsCorte.calcularPrevisao(val.media, "media")
                        }}
                     />

                  </div>

                  <div>
                     <Label>Quantidade de Corações</Label>
                     <Input
                        name="coracoes"
                        type="number"
                        value={statesCorte.corteCoracao.coracoes || 0}
                        onChange={(e) => libsCorte.calcularPrevisao(Number(e.target.value), "corte")}
                     />
                  </div>

                  <div>
                     <Label>Semana do Corte</Label>
                     <Input
                        name="semanacorte"
                        type="number"
                        value={statesCorte.corteCoracao.semana || 0}
                        onChange={(e) => libsCorte.updateCorte("semana", Number(e.target.value))}
                     />
                  </div>

                  <div>
                     <Label>Ano do Corte</Label>
                     <Input
                        name="anocorte"
                        type="number"
                        value={statesCorte.corteCoracao.ano || new Date().getFullYear()}
                        onChange={(e) => libsCorte.updateCorte("ano", Number(e.target.value))}
                     />
                  </div>

                  <div>
                     <Label>Semana da Previsão</Label>
                     <Input
                        name="semanaprevisao"
                        type="number"
                        value={statesCorte.previsao.semana || 0}
                        onChange={() => { }}
                     />
                  </div>

                  <div>
                     <Label>Ano da Previsão</Label>
                     <Input
                        name="anoprevisao"
                        type="number"
                        value={statesCorte.previsao.ano || new Date().getFullYear()}
                        onChange={() => { }}
                     />
                  </div>

                  <div>
                     <Label>Previsão (Qtd.)</Label>
                     <Input
                        name="previsao"
                        type="number"
                        value={statesCorte.previsao.previsao || 0}
                        onChange={(e) => libsCorte.updateCorte("previsao", Number(e.target.value))}
                     />
                  </div>

               </div>
            </div>
         </form>
      </>
   )
}
'use client'

import { JSX, useEffect } from "react"
import { Modal } from "@/components/ui/modal"
import Label from "@/components/form/Label"
import Button from "@/components/ui/button/Button"
import { FaFilter, FaTimes, FaTrash } from "react-icons/fa"
import { useAreas } from "@/context/context.area"
import InputDropdownGeneric from "@/components/ui/dropdown/DropdownObj"
import { useLotes } from "@/context/context.lotes"
import { useFitas } from "@/context/context.fitas"
import { useInventario } from "@/context/context.dashbord.invent"
import { Tooltip } from "@/components/ui/tooltip"

export function ModalFiltrosInventario(): JSX.Element {
    const { libs: libsAreas, states: statesAreas } = useAreas()
    const { libs: libsLotes, states: statesLotes } = useLotes()
    const { libs: libsFitas, states: statesFitas } = useFitas()
    const { libs: libsInvent, states: statesInvent } = useInventario()
  
    
    useEffect(() => {
        const loadData = async () => {
        await Promise.all([
            libsAreas.loadAreas(false),
            libsFitas.loadFitas(false),
            libsLotes.loadLotes(false)
        ])
    }
        loadData()
        
    }, [])

    const fecharResetarModal = (): void => {
       
        libsInvent.updateStates({
            isOpen: false
        })
    }

    return (
        <Modal isOpen={statesInvent.isOpen} onClose={libsInvent.closeModal} showCloseButton={false}>
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
                <div className="relative flex h-[90vh] w-full max-w-[700px] flex-col overflow-hidden rounded-3xl bg-white dark:bg-gray-900">

                    {/* HEADER */}
                    <div className="px-6 py-5 border-b border-gray-200 dark:border-white/10">
                        <div className="flex items-center justify-between">
                            <h4 className="text-2xl font-semibold text-gray-800 dark:text-white/90">
                                Filtros
                            </h4>
                            <div className="h-[40px] flex items-center mt-2">

                            </div>
                        </div>
                        <p className="text-[16px] text-gray-500 dark:text-gray-400">
                            Selecione os filtros desejados
                        </p>
                    </div>

                    {/* FORMULÁRIO */}
                    <form className="flex-1 overflow-y-auto px-6 py-4">
                        <div className="mb-4">
                            <div className="grid grid-cols-1 gap-y-6">

                                <div className="col-span-2">
                                    <Label>Lotes</Label>

                                    {/* Linha: dropdown ocupa todo o espaço restante, botão mantém tamanho natural */}
                                    <div className="flex items-center gap-3 w-full">
                                        <div className="flex-1">
                                            <InputDropdownGeneric
                                                value={"Clique para selecionar o lote"}
                                                labelKey={"lote"}
                                                options={statesLotes.lotes}
                                                onSelect={(val) => libsInvent.updateFilters("Lote", val.lote, "add")}
                                            />
                                        </div>

                                        {statesInvent.filtrosLote.length > 0 &&
                                            <Button
                                                startIcon={<FaTrash />}
                                                variant="primary"
                                                size="sm"
                                                className="whitespace-nowrap"
                                                onClick={() => { libsInvent.removeFilters("Lote") }}
                                            >
                                                Limpar Filtro
                                            </Button>

                                        }
                                    </div>

                                    {/* Área dos filtros selecionados */}
                                    <div className="mt-2 min-h-[80px] rounded-2xl border border-gray-300 p-3 flex flex-wrap gap-2 bg-gray-50">
                                        {statesInvent.filtrosLote.map((item) => (
                                            <Tooltip
                                                key={`tooltip${item}`}
                                                content={"Clique para remover"}>
                                                <Button
                                                    startIcon={<FaTrash />}
                                                    key={item}
                                                    variant="orange"
                                                    size="sm"
                                                    className="flex items-center gap-1"
                                                    onClick={() => { libsInvent.updateFilters("Lote", item, "remove") }}
                                                >
                                                    {item}
                                                </Button>
                                            </Tooltip>
                                        ))}

                                        {statesInvent.filtrosLote.length === 0 && (
                                            <span className="text-gray-400 text-sm italic">
                                                Nenhum lote selecionado
                                            </span>
                                        )}
                                    </div>
                                </div>

                                <div className="col-span-2">
                                    <Label>Área</Label>

                                    {/* Linha: dropdown ocupa todo o espaço restante, botão mantém tamanho natural */}
                                    <div className="flex items-center gap-3 w-full">
                                        <div className="flex-1">
                                            <InputDropdownGeneric
                                                value={"Clique para selecionar a área"}
                                                labelKey={"area"}
                                                options={statesAreas.areas}
                                                onSelect={(val) => libsInvent.updateFilters("Area", val.area, "add")}
                                            />
                                        </div>

                                        {statesInvent.filtrosArea.length > 0 &&
                                            <Button
                                                startIcon={<FaTrash />}
                                                variant="primary"
                                                size="sm"
                                                className="whitespace-nowrap"
                                                onClick={() => { libsInvent.removeFilters("Area") }}
                                            >
                                                Limpar Filtro
                                            </Button>

                                        }
                                    </div>

                                    {/* Área dos filtros selecionados */}
                                    <div className="mt-2 min-h-[80px] rounded-2xl border border-gray-300 p-3 flex flex-wrap gap-2 bg-gray-50">
                                        {statesInvent.filtrosArea.map((item) => (
                                            <Tooltip
                                                key={`tooltip${item}`}
                                                content={"Clique para remover"}>
                                                <Button
                                                    startIcon={<FaTrash />}
                                                    key={item}
                                                    variant="orange"
                                                    size="sm"
                                                    className="flex items-center gap-1"
                                                    onClick={() => { libsInvent.updateFilters("Area", item, "remove") }}
                                                >
                                                    {item}
                                                </Button>
                                            </Tooltip>
                                        ))}

                                        {statesInvent.filtrosArea.length === 0 && (
                                            <span className="text-gray-400 text-sm italic">
                                                Nenhuma área selecionada
                                            </span>
                                        )}
                                    </div>
                                </div>

                                <div className="col-span-2">
                                    <Label>Fita</Label>

                                    {/* Linha: dropdown ocupa todo o espaço restante, botão mantém tamanho natural */}
                                    <div className="flex items-center gap-3 w-full">
                                        <div className="flex-1">
                                            <InputDropdownGeneric
                                                value={"Clique para selecionar a fita"}
                                                labelKey={"fita"}
                                                options={statesFitas.fitas}
                                                onSelect={(val) => libsInvent.updateFilters("Fita", val.fita, "add")}
                                            />
                                        </div>

                                        {statesInvent.filtrosFita.length > 0 &&
                                            <Button
                                                startIcon={<FaTrash />}
                                                variant="primary"
                                                size="sm"
                                                className="whitespace-nowrap"
                                                onClick={() => { libsInvent.removeFilters("Fita") }}
                                            >
                                                Limpar Filtro
                                            </Button>

                                        }
                                    </div>

                                    {/* Área dos filtros selecionados */}
                                    <div className="mt-2 min-h-[80px] rounded-2xl border border-gray-300 p-3 flex flex-wrap gap-2 bg-gray-50">
                                        {statesInvent.filtrosFita.map((item) => (
                                            <Tooltip
                                                key={`tooltip${item}`}
                                                content={"Clique para remover"}>
                                                <Button
                                                    startIcon={<FaTrash />}
                                                    key={item}
                                                    variant="orange"
                                                    size="sm"
                                                    className="flex items-center gap-1"
                                                    onClick={() => { libsInvent.updateFilters("Fita", item, "remove") }}
                                                >
                                                    {item}
                                                </Button>
                                            </Tooltip>
                                        ))}

                                        {statesInvent.filtrosFita.length === 0 && (
                                            <span className="text-gray-400 text-sm italic">
                                                Nenhuma fita selecionada
                                            </span>
                                        )}
                                    </div>
                                </div>
                                <div className="col-span-2">
                                    <Label>Peso da Cx</Label>

                                    {/* Linha: dropdown ocupa todo o espaço restante, botão mantém tamanho natural */}
                                    <div className="flex items-center gap-3 w-full">
                                        <div className="flex-1">
                                            <InputDropdownGeneric
                                                value={`${statesInvent.pesocx} Kg`}
                                                labelKey={"pesocx"}
                                                options={Array.from({ length: 12 }, (_, i) => {
                                                    const valor = 12 + i;
                                                    return { pesocx: valor, label: `${valor} Kg`, value: valor }
                                                })}
                                                onSelect={(val) => {
                                                   
                                                    libsInvent.updateState("pesocx", val.pesocx)
                                                    libsInvent.calcKPIs(statesInvent.dataFiltered, undefined, undefined, val.pesocx)
                                                }}
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </form>

                    {/* FOOTER */}
                    <div className="flex items-center justify-end gap-3 border-t border-gray-200 px-6 py-4 dark:border-white/10">

                        {
                            (
                                statesInvent.filtrosLote.length > 0 ||
                                statesInvent.filtrosArea.length > 0 ||
                                statesInvent.filtrosFita.length > 0
                            )
                            &&
                            <>
                                <Button
                                    startIcon={<FaFilter />}
                                    variant="green"
                                    size="sm"
                                    className="whitespace-nowrap"
                                    onClick={() => { libsInvent.filterInventario() }}
                                >
                                    Filtrar
                                </Button>
                                <Button
                                    startIcon={<FaTrash />}
                                    variant="red"
                                    size="sm"
                                    className="whitespace-nowrap"
                                    onClick={() => { libsInvent.removeFilters("All") }}
                                >
                                    Limpar Filtros
                                </Button>
                            </>
                        }

                        <Button
                            startIcon={<FaTimes size={14} />}
                            size="sm"
                            variant="outline"
                            onClick={fecharResetarModal}
                        >
                            Fechar
                        </Button>


                    </div>
                </div>
            </div>
        </Modal>
    )
}

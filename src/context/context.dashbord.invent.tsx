'use client'

import { delay } from '@/lib/delay'
import { findAllInvent } from '@/service/invent.service'
import { setupStatesInvent } from '@/setups/setup.state.invent'
import { Inventario, LibsInventContext, Params, PropsInventContext, StatesInventContext } from '@/types/types.dashboard.invent'
import { createContext, useContext, useState, ReactNode } from 'react'

// criação do context
const Context = createContext<PropsInventContext | undefined>(undefined)

export const InventProvider = ({ children }: { children: ReactNode }) => {
    const [states, setStates] = useState<StatesInventContext>(setupStatesInvent)

    const libs: LibsInventContext = {
        openModal: function (): void {
            libs.updateState("isOpen", true)
        },
        closeModal: function (): void {
            libs.updateState("isOpen", false)
        },
        updateState: <K extends keyof StatesInventContext>(key: K, value: StatesInventContext[K]) => {
            setStates(prev => ({ ...prev, [key]: value }))
        },

        updateStates: (values: Partial<StatesInventContext>) => {
            setStates(prev => ({ ...prev, ...values }))
        },
        calcKPIs: (inventario: Inventario[], media = 0, load = false, pesocx = 0) => {
            const cachos = inventario.reduce((acc, item) => acc + item.total, 0)
            const kg = (cachos * (media ? media : states.params.mediacacho))
            const toneladas = kg / 1000
            const caixas = kg / (load ? pesocx : states.pesocx)
            libs.updateStates({
                cachos,
                toneladas,
                caixas
            })
        }
        ,
        async loadInventario(force = false) {
            try {
                libs.updateState("load", true)
                const cachedInvent = localStorage.getItem("inventario")
                const cachedParams = localStorage.getItem("paramsanuais")

                if (cachedInvent && cachedInvent.length > 0 && !force) {
                    const inventarioLocal = JSON.parse(cachedInvent)
                    const paramsLocais = JSON.parse(cachedParams ?? "{}") as Params
                    libs.filterInventario(inventarioLocal, true, paramsLocais.mediacacho)
                    libs.updateState("params", paramsLocais)
                    return
                }
                await delay(1000)

                const response = await findAllInvent()
                const { inventario, params } = response
                libs.filterInventario(inventario, true, params.mediacacho)
                libs.updateState("params", params)
                localStorage.setItem("inventario", JSON.stringify(inventario))
                localStorage.setItem("paramsanuais", JSON.stringify(params))
            } catch (error) {
                console.error("Erro ao carregar as areas:", error)
                libs.updateStates({
                    message: "Erro ao carregar as areas",
                    status: 500
                })
            } finally {
                libs.updateState("load", false)
            }
        },
        filterInventario: function (data = [], load = false, media = 0): void {
            const dataapi = load ? data : states.data;

            if (!Array.isArray(dataapi)) {
                libs.updateState("dataFiltered", []);
                return;
            }

            const { filtrosLote, filtrosArea, filtrosFita } = states;

            let filtrado = dataapi;

            // Se houver filtros de Lote, mantém apenas os correspondentes
            if (filtrosLote.length > 0) {
                filtrado = filtrado.filter(item =>
                    filtrosLote.some(filtro =>
                        String(item.lote).toLowerCase() === String(filtro).toLowerCase()
                    )
                );
            }

            // Se houver filtros de Área, mantém apenas os correspondentes
            if (filtrosArea.length > 0) {
                filtrado = filtrado.filter(item =>
                    filtrosArea.some(filtro =>
                        String(item.area).toLowerCase() === String(filtro).toLowerCase()
                    )
                );
            }

            // Se houver filtros de Fita, mantém apenas os correspondentes
            if (filtrosFita.length > 0) {
                filtrado = filtrado.filter(item =>
                    filtrosFita.some(filtro =>
                        String(item.fita).toLowerCase() === String(filtro).toLowerCase()
                    )
                );
            }

            libs.calcKPIs(filtrado, media, load, states.pesocx)

            libs.updateStates({
                dataFiltered: filtrado,
                ...(load ? { data } : {}),
                isOpen: false
            });
        }
        ,
        updateFilters: function (
            mode: "Area" | "Lote" | "Fita",
            value: string,
            action: "add" | "remove"
        ): void {
            const key = `filtros${mode}` as const;
            const atual = (states[key] ?? []) as string[];

            const normalize = (s: string) => s.trim();
            const novoValor = normalize(value);

            // função utilitária: extrai número final da string ("Área 3" → 3)
            const getNumeroFinal = (str: string): number | null => {
                const match = str.match(/(\d+)\s*$/);
                return match ? parseInt(match[1], 10) : null;
            };

            let atualizado: string[];

            if (action === "remove") {
                // Remove o item (case-insensitive)
                atualizado = atual.filter(
                    (item) => normalize(item).toLowerCase() !== novoValor.toLowerCase()
                );
            } else {
                // action === "add"
                const exists = atual.some(
                    (item) => normalize(item).toLowerCase() === novoValor.toLowerCase()
                );
                if (exists) return; // evita duplicado

                atualizado = [...atual, novoValor];
            }

            // ordenação principal com base no modo
            const sorted = (() => {
                if (mode === "Lote" || mode === "Area") {
                    return atualizado.sort((a, b) => {
                        const numA = getNumeroFinal(a);
                        const numB = getNumeroFinal(b);

                        if (numA !== null && numB !== null) return numA - numB;
                        if (numA !== null) return -1;
                        if (numB !== null) return 1;

                        return a.localeCompare(b, "pt-BR", { sensitivity: "base" });
                    });
                }

                // modo === "Fita" → apenas alfabético
                return atualizado.sort((a, b) =>
                    a.localeCompare(b, "pt-BR", { sensitivity: "base" })
                );
            })();

            libs.updateState(key, sorted);
        },
        removeFilters: function (mode: "Area" | "Lote" | "Fita" | "All"): void {
            if (mode !== "All") {
                libs.updateState(`filtros${mode}`, [])
                return
            }
            libs.updateStates({
                filtrosArea: [],
                filtrosFita: [],
                filtrosLote: [],
                dataFiltered: states.data
            })
            libs.calcKPIs(states.data, undefined, undefined,)
        }
    }

    return (
        <Context.Provider value={{ states, libs }}>
            {children}
        </Context.Provider>
    )
}

export const useInventario = () => {
    const context = useContext(Context)
    if (!context) {
        throw new Error('useInventario deve ser usado dentro de InventProvider')
    }
    return context
}

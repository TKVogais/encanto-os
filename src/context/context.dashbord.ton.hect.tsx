'use client'

import { createContext, useContext, useState, ReactNode } from 'react'
import { delay } from '@/lib/delay'
import { FiltroMes, LibsTonHectContext, PropsTonHectContext, StatesTonHectContext, TonHectares } from '@/types/types.dashboard.ton.hect'
import { setupFiltroMes, setupStatesTonHect } from '@/setups/setup.states.hect.ton'
import { findAllTonHect } from '@/service/ton.hectares.service'


// criação do context
const Context = createContext<PropsTonHectContext | undefined>(undefined)

export const TonHectaresProvider = ({ children }: { children: ReactNode }) => {
    const [states, setStates] = useState<StatesTonHectContext>(setupStatesTonHect)

    const libs: LibsTonHectContext = {
        openModal: function (): void {
            libs.updateState("isOpen", true)
        },
        closeModal: function (): void {
            libs.updateState("isOpen", false)
        },
        updateState: <K extends keyof StatesTonHectContext>(key: K, value: StatesTonHectContext[K]) => {
            setStates(prev => ({ ...prev, [key]: value }))
        },

        updateStates: (values: Partial<StatesTonHectContext>) => {
            setStates(prev => ({ ...prev, ...values }))
        },
        async loadTonHect(force = false) {
            try {
                libs.updateState("load", true)
                const cachedTonHectares = localStorage.getItem("tonhectares")
                if (cachedTonHectares && cachedTonHectares.length > 0 && !force) {
                    const cachedTonHectaresParsed = JSON.parse(cachedTonHectares) as TonHectares[]
                    libs.filterTonHect(cachedTonHectaresParsed, setupFiltroMes)
                    return
                }
                await delay(1000)
                const tonHectares = await findAllTonHect()
                libs.filterTonHect(tonHectares, setupFiltroMes)
                localStorage.setItem("tonhectares", JSON.stringify(tonHectares))
            } catch (error) {
                console.log(error)

            } finally {
                libs.updateState("load", false)
            }
        },
        filterTonHect: function (data?: TonHectares[], filtro?: FiltroMes): void {
            const dados = data ?? states.tonHectares;
            const filtroFinal = filtro ?? states.filtroMes;

            // ✅ Filtra pelos meses até o filtro definido (ou tudo se mes = 0)
            const dadosFiltrados =
                filtroFinal.mes > 0
                    ? dados.filter((d) => d.mes <= filtroFinal.mes)
                    : dados;



            // ✅ Agrupa por área e soma corretamente os valores de totalkg
            const agrupado = dadosFiltrados.reduce((acc, curr) => {
                const area = curr.area;
                const valor = Number(curr.totalkg) || 0; // <- conversão explícita para número

                if (!acc[area]) acc[area] = 0;
                acc[area] += valor;

                return acc;
            }, {} as Record<string, number>);

            // ✅ Converte o resultado em array
            const resultado = Object.entries(agrupado).map(([area, total]) => ({
                area,
                totalkg: Number(total.toFixed(2)), // mantém número com duas casas
            }));

            libs.updateStates({
                tonHectaresFiltered: resultado,
                ...(data ? { tonHectares: data } : {}),
                ...(filtro ? { filtroMes: filtro } : {}),
            });
        }


    }

    return (
        <Context.Provider value={{ states, libs }}>
            {children}
        </Context.Provider>
    )
}

export const useTonHect = () => {
    const context = useContext(Context)
    if (!context) {
        throw new Error('useTonHect deve ser usado dentro de TonHectaresProvider')
    }
    return context
}

'use client'

import { createContext, useContext, useState, ReactNode } from 'react'
import { delay } from '@/lib/delay'
import { LibsMediasColheitaContext, LinhaMedias, MediaColheitasArea, PropsMediasColheitaContext, StatesMediasColheitaContext } from '@/types/types.dashboard.media.area'
import { setupStatesMediasColheitas } from '@/setups/setup.states.media.colheita'
import { findAllMediasColheitas } from '@/service/colheita.service'


// criação do context
const Context = createContext<PropsMediasColheitaContext | undefined>(undefined)

export const MediasColheitasProvider = ({ children }: { children: ReactNode }) => {
    const [states, setStates] = useState<StatesMediasColheitaContext>(setupStatesMediasColheitas)
    const libs: LibsMediasColheitaContext = {
        openModal: function (): void {
            libs.updateState("isOpen", true)
        },
        closeModal: function (): void {
            libs.updateState("isOpen", false)
        },
        updateState: <K extends keyof StatesMediasColheitaContext>(key: K, value: StatesMediasColheitaContext[K]) => {
            setStates(prev => ({ ...prev, [key]: value }))
        },

        updateStates: (values: Partial<StatesMediasColheitaContext>) => {
            setStates(prev => ({ ...prev, ...values }))
        },
        async loadMediasColheitas(force = false) {
            try {
                libs.updateState("load", true)
                const cachedMedias = localStorage.getItem("mediascolheitasmensal")
                console.log(cachedMedias)
                if (cachedMedias && cachedMedias.length > 0 && !force) {
                    const cachedTonHectaresParsed = JSON.parse(cachedMedias) as MediaColheitasArea[]
                    libs.filterMediasColheitas(cachedTonHectaresParsed)
                    return
                }
                await delay(1000)
                const mediasColheitas = await findAllMediasColheitas()
                libs.filterMediasColheitas(mediasColheitas ?? [])
                localStorage.setItem("mediascolheitasmensal", JSON.stringify(mediasColheitas))
            } catch (error) {
                console.log(error)

            } finally {
                libs.updateState("load", false)
            }
        },
        filterMediasColheitas: function (data: MediaColheitasArea[]) {
            // Pega todas as áreas únicas e ordena pelo número no final (N1, N2, ...)
            const areas = Array.from(new Set(data.map((d) => d.areas))).sort((a, b) => {
                const numA = parseInt(a.replace(/\D/g, ""), 10) || 0;
                const numB = parseInt(b.replace(/\D/g, ""), 10) || 0;
                return numA - numB;
            });

            const filtrados: LinhaMedias[] = [];

            areas.forEach((a) => {
                const values: number[] = [];
                let totalcachos = 0;
                let totalkgcolhidos = 0;

                meses.forEach((m) => {
                    // encontra o item do mês e área
                    const value = data.find((d) => d.areas === a && d.mes === m.mes);

                    // soma totais mensais
                    totalcachos += Number(value?.cachos ?? 0);
                    totalkgcolhidos += Number(value?.kgcolhidos ?? 0);

                    // calcula média do mês
                    const media =
                        value && Number(value.cachos) > 0
                            ? Number(value.kgcolhidos) / Number(value.cachos)
                            : 0;

                    values.push(Number(media.toFixed(1)));
                });

                // calcula média final da área
                const mediaFinal =
                    totalcachos > 0 ? Number((totalkgcolhidos / totalcachos).toFixed(2)) : 0;

                values.push(mediaFinal);

                filtrados.push({ area: a, values });
            });

            libs.updateStates({
                mediasFiltered: filtrados,
                ...(data ? { medias: data } : {}),
            });
            console.log(filtrados)
        }
    }

    return (
        <Context.Provider value={{ states, libs }}>
            {children}
        </Context.Provider>
    )
}

export const useMediasColheitas = () => {
    const context = useContext(Context)
    if (!context) {
        throw new Error('useTonHect deve ser usado dentro de TonHectaresProvider')
    }
    return context
}


const meses = [
    { mes: 1, label: "Jan" },
    { mes: 2, label: "Fev" },
    { mes: 3, label: "Mar" },
    { mes: 4, label: "Abr" },
    { mes: 5, label: "Mai" },
    { mes: 6, label: "Jun" },
    { mes: 7, label: "Jul" },
    { mes: 8, label: "Ago" },
    { mes: 9, label: "Set" },
    { mes: 10, label: "Out" },
    { mes: 11, label: "Nov" },
    { mes: 12, label: "Dez" },
];

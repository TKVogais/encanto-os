'use client'

import { delay } from '@/lib/delay'
import { findAllPrevisoes } from '@/service/previsoes.service'
import { setupStatesPrev } from '@/setups/setup.states.prev'
import { Coracoes, CorteCoracaoSemanal, LibsPrevContext, Previsao, Previsto, PropsPrevContext, Realizado, SemanaData, SemanaDataPR, StatesPrevContext, PrevisaoRealizadoEntry } from '@/types/types.dashboard.previsao'
import { createContext, useContext, useState, ReactNode } from 'react'

// criação do context
const Context = createContext<PropsPrevContext | undefined>(undefined)

export const PrevProvider = ({ children }: { children: ReactNode }) => {
    const [states, setStates] = useState<StatesPrevContext>(setupStatesPrev)

    const libs: LibsPrevContext = {
        openModal: function (): void {
            libs.updateState("isOpen", true)
        },
        closeModal: function (): void {
            libs.updateState("isOpen", false)
        },
        updateState: <K extends keyof StatesPrevContext>(key: K, value: StatesPrevContext[K]) => {
            setStates(prev => ({ ...prev, [key]: value }))
        },

        updateStates: (values: Partial<StatesPrevContext>) => {
            setStates(prev => ({ ...prev, ...values }))
        },
        async loadPrevisao(force = false, mode: "previsao" | "coracoes") {
            try {
                libs.updateState("load", true)
                const cachedPrevColheita = localStorage.getItem("PRT")
                const cachedParams = localStorage.getItem("paramsanuais")
                const cachedPrev = localStorage.getItem("previsto")
                const cachedReal = localStorage.getItem("realizado")
                const coracoesSemanal = localStorage.getItem("coracoesSemanal")

                if (cachedPrevColheita && cachedPrevColheita.length > 0 && !force) {
                    console.log("EXECUTEI O CACHE LOCAL")
                    const coracoesLocal = JSON.parse(coracoesSemanal ?? "[]") as Coracoes[];
                    const previsaoLocal = JSON.parse(cachedPrevColheita ?? "[]") as Previsao[]
                    const paramsLocais = JSON.parse(cachedParams ?? "[]")
                    const previstoLocal = JSON.parse(cachedPrev ?? "[]") as Previsto[]
                    const realizadoLocal = JSON.parse(cachedReal ?? "[]") as Realizado[]
                    libs.convertPrev(previsaoLocal, mode)
                    libs.convertPrevRealizado(previstoLocal, realizadoLocal)
                    libs.updateStates({
                        meta: paramsLocais.meta,
                        percentmeta: paramsLocais.percenmeta,
                        colhido: paramsLocais.colhido,
                        previsto: paramsLocais.previsto,
                        mediacachos: paramsLocais.mediacacho,
                        cachoscortados: paramsLocais.coracoescorte,
                        cachoscolhidos: paramsLocais.cachoscolhidos,
                        coracoes: coracoesLocal
                    })
                    const menorSemana = Math.min(...coracoesLocal.map((c: CorteCoracaoSemanal) => c.semanacorte))

                    libs.filterCoracoesSemana(coracoesLocal, menorSemana)
                    return
                }
                await delay(1000)

                const previsaoApi = await findAllPrevisoes()
                console.log(previsaoApi)
                const { params, previsao, previsto, realizado, coracoes } = previsaoApi

                const menorSemana = Math.min(...coracoes.map((c: CorteCoracaoSemanal) => c.semanacorte))

                libs.filterCoracoesSemana(coracoes, menorSemana)

                libs.convertPrev(previsao, mode)
                libs.convertPrevRealizado(previsto as Previsto[], realizado as Realizado[])
                libs.updateStates({
                    meta: params.meta,
                    percentmeta: params.percenmeta,
                    colhido: params.colhido,
                    previsto: params.previsto,
                    mediacachos: params.mediacacho,
                    cachoscortados: params.coracoescorte,
                    cachoscolhidos: params.cachoscolhidos,
                    coracoes: coracoes,
                    filtroSemana: menorSemana
                })
                console.log("SALVANDO DADOS")
                localStorage.setItem("PRT", JSON.stringify(previsao))
                localStorage.setItem("paramsanuais", JSON.stringify(params))
                localStorage.setItem("previsto", JSON.stringify(previsto))
                localStorage.setItem("realizado", JSON.stringify(realizado))
                localStorage.setItem("coracoesSemanal", JSON.stringify(coracoes))
            } catch (error) {
                console.log(error)
                console.error("Erro ao carregar as areas:", error)
                libs.updateStates({
                    message: "Erro ao carregar as areas",
                    status: 500
                })
            } finally {
                libs.updateState("load", false)
            }
        },
        convertPrev: function (apiData: Previsao[], mode: "previsao" | "coracoes") {
            if (!apiData || apiData.length === 0) return

            // 1️⃣ Ordena todos os registros pela ordem cronológica (ano + semana)
            const ordenado: Previsao[] = apiData
                .slice()
                .sort((a, b) => {
                    const anoA = a.anoprev ?? a.anocorte
                    const anoB = b.anoprev ?? b.anocorte
                    const semA = a.semanaprev ?? a.semanacorte
                    const semB = b.semanaprev ?? b.semanacorte
                    return anoA !== anoB ? anoA - anoB : semA - semB
                })

            const removePrimeiro = ordenado.length === 16
            const baseValor = removePrimeiro ? Number((Number(ordenado[0][mode]) / (mode === "previsao" ? 1000 : 1)).toFixed(1)) : 0

            const registros = removePrimeiro ? ordenado.slice(1) : ordenado

            // 3️⃣ Calcula variações sequenciais (sem reset por ano)
            const calculado = registros.map((item, i) => {
                const atual = Number((Number(item[mode]) / (mode === "previsao" ? 1000 : 1)).toFixed(1))
                const anterior = i === 0 ? baseValor : Number((Number(registros[i - 1][mode]) / (mode === "previsao" ? 1000 : 1)).toFixed(1))

                const variacao = i === 0 && !removePrimeiro
                    ? 100
                    : anterior !== 0
                        ? ((atual - anterior) / anterior) * 100
                        : 0

                return {
                    ano: item.anoprev ?? item.anocorte,
                    semana: mode === "previsao" ? item.semanaprev : item.semanacorte,
                    valor: atual,
                    variacao: Number(variacao.toFixed(2)),
                    cor: item?.fita?.hex,
                }
            })


            // 4️⃣ Reagrupa por ano apenas para estrutura do gráfico
            const agrupado: Record<number, SemanaData[]> = {}
            for (const item of calculado) {
                if (!agrupado[item.ano]) agrupado[item.ano] = []
                agrupado[item.ano].push({
                    semana: item.semana,
                    valor: item.valor,
                    variacao: item.variacao,
                    cor: item.cor
                })
            }

            const resume = Object.entries(agrupado).map(([ano, semanas]) => ({
                ano: Number(ano),
                semanas,
            }))

            const prevTrim = resume.reduce((accAno, ano) => {
                const somaAno = ano.semanas.reduce((accSem, semana) => accSem + semana.valor, 0)
                return accAno + somaAno
            }, 0)

            libs.updateStates({
                data: resume,
                prevTrim
            })
        },

        convertPrevRealizado: (previsto: Previsto[], realizado: Realizado[]) => {
            const MESES = ["Jan", "Fev", "Mar", "Abr", "Mai", "Jun", "Jul", "Ago", "Set", "Out", "Nov", "Dez"];

            const mapa = new Map<string, { previsto: number; realizado: number }>();

            // 1. Somar valores REALIZADOS (kgcolhidos)
            for (const r of realizado) {
                const ano = Number(r.ano ?? 0);
                const mes = Number(r.mes ?? 0);
                const valorRealizado = Number(r.kgcolhidos ?? 0);

                if (!ano || !mes) {
                    console.warn("[BP] Realizado inválido", r);
                    continue;
                }

                const chave = `${ano}-${mes}`;
                if (!mapa.has(chave)) mapa.set(chave, { previsto: 0, realizado: 0 });
                mapa.get(chave)!.realizado += valorRealizado;

                console.log("[BP] Realizado adicionado", { chave, valorRealizado });
            }

            // 2. Somar valores PREVISTOS (kgprevistos)
            for (const p of previsto) {
                const ano = Number(p.anoprev ?? 0);
                const mes = Number(p.mes ?? 0);
                const valorPrevisto = Number(p.previsao ?? 0);

                if (!ano || !mes) {
                    console.warn("[BP] Previsto inválido", p);
                    continue;
                }

                const chave = `${ano}-${mes}`;
                if (!mapa.has(chave)) mapa.set(chave, { previsto: 0, realizado: 0 });
                mapa.get(chave)!.previsto += valorPrevisto;

                console.log("[BP] Previsto adicionado", { chave, valorPrevisto });
            }

            console.log("[BP] Mapa final", mapa);

            // Converter para o formato desejado
            const porAno = new Map<number, SemanaDataPR[]>();
            for (const [chave, valores] of mapa.entries()) {
                const [ano, mes] = chave.split("-").map(Number);
                const variacao = valores.previsto
                    ? Number((((valores.realizado - valores.previsto) / valores.previsto) * 100).toFixed(2))
                    : 0;

                if (!porAno.has(ano)) porAno.set(ano, []);
                porAno.get(ano)!.push({
                    mes: MESES[mes - 1] ?? `Mês ${mes}`,
                    valores,
                    variacao
                } as SemanaDataPR);
            }

            // Ordenar meses dentro de cada ano
            const finalData = Array.from(porAno.entries()).map(([ano, semanas]) => ({
                ano,
                semanas: semanas.sort((a, b) => MESES.indexOf(a.mes) - MESES.indexOf(b.mes)),
            }));

            console.log("[BP] FinalData Previsto x Realizado", finalData);

            libs.updateState("dataprevrealizado", finalData as unknown as PrevisaoRealizadoEntry[]);
        }
        ,
        filterCoracoesSemana: function (data?: CorteCoracaoSemanal[], filtro?: number): void {
            const dataarray = data ?? states.coracoes
            const filtroSemana = filtro ?? states.filtroSemana

            // Filtra pelos registros da semana
            const filtrados = dataarray.filter((d) => d.semanacorte === filtroSemana)

            // Ordena alfabeticamente e numericamente (N1, N2, N10, etc)
            const ordenados = filtrados.sort((a, b) =>
                a.area.localeCompare(b.area, 'pt-BR', { numeric: true, sensitivity: 'base' })
            )

            libs.updateState("coracoesFiltered", ordenados)
        }


    }

    return (
        <Context.Provider value={{ states, libs }}>
            {children}
        </Context.Provider>
    )
}

export const usePrev = () => {
    const context = useContext(Context)
    if (!context) {
        throw new Error('usePrev deve ser usado dentro de PrevProvider')
    }
    return context
}

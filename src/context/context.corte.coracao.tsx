// src/context/context.cortecoracoes.tsx
'use client'

import { createContext, useContext, useState, ReactNode } from "react";
import { delay } from "@/lib/delay";
import { setupCorteCoracao, setupPrevisao, setupStatesCorteCoracoes } from "@/setups/setup.states.cortecoracao";
import { CorteCoracao, LibsCorteCoracoesContext, Previsao, PropsCorteCoracoesContext, StatesCorteCoracoesContext } from "@/types/types.corte.coracao";
import { createUpdateCortes, findAllCortes } from "@/service/corte.coracao.service";
import { getISOWeek, addDays, } from "date-fns"

const Context = createContext<PropsCorteCoracoesContext | undefined>(undefined);

export const CorteCoracoesProvider = ({ children }: { children: ReactNode }) => {
  const [states, setStates] = useState<StatesCorteCoracoesContext>(setupStatesCorteCoracoes);

  const libs: LibsCorteCoracoesContext = {
    openModal: () => libs.updateState("isOpen", true),
    closeModal: () => libs.updateState("isOpen", false),

    updateState: <K extends keyof StatesCorteCoracoesContext>(key: K, value: StatesCorteCoracoesContext[K]) => {
      setStates(prev => ({ ...prev, [key]: value }));
    },

    updateStates: (values: Partial<StatesCorteCoracoesContext>) => {
      setStates(prev => ({ ...prev, ...values }));
    },

    updateCorte: <K extends keyof CorteCoracao>(key: K, value: CorteCoracao[K]) => {
      setStates(prev => ({ ...prev, corteCoracao: { ...prev.corteCoracao, [key]: value } }));
    },

    createUpdateCorte: async (mode) => {
      libs.updateState("load", true);
      try {
        await delay();
        const response = await createUpdateCortes(mode, states.corteCoracao, states.previsao);
        libs.updateStates({
          message: response.message,
          status: response.status,
          load: false
        });
        await delay(1500);
        if (response.status === 200 && response.cortecoracao) {
          const cached = localStorage.getItem("cortes");
          const cortes: CorteCoracao[] = cached ? JSON.parse(cached) : [];
          const corteWithPush = {
            ...response.cortecoracao,
            area: states.corteCoracao.area,
            fita: states.corteCoracao.fita
          };
          if (mode === "create") {
            cortes.push(corteWithPush);
          } else if (mode === "update") {
            const idx = cortes.findIndex(b => b.idcortecoracao === response.cortecoracao.idcortecoracao);
            if (idx !== -1) {
              cortes[idx] = corteWithPush;
            } else {
              // caso não encontre, opcionalmente adiciona
              cortes.push(corteWithPush);
            }
          }

          // Salva e atualiza estado
          localStorage.setItem("cortes", JSON.stringify(cortes));

          libs.updateStates({
            cortes: cortes,
            isOpen: false
          });
        }

        libs.updateState("message", "");
      } catch {
        libs.updateStates({
          status: 500,
          message: "Falha ao cadastrar a área!"
        });
        await delay(2000);
        libs.updateState("message", "");
      }
    },

    validarCorte: () => {
      const c = states.corteCoracao;
      if (!c) return false;
      // basic validation
      return !!c.datacorte && c.coracoes > 0 && c.semana > 0 && c.ano > 0;
    },

    compararCorte: () => {
      const c = states.corteCoracao;
      const s = states.corteCoracaoSelecionado;
      return c.datacorte === s.datacorte &&
        c.coracoes === s.coracoes &&
        c.semana === s.semana &&
        c.ano === s.ano;
    },

    statusForVariant: (status) => {
      switch (status) {
        case 200: return "success";
        case 400: return "warning";
        case 500: return "error";
        default: return "info";
      }
    },

    loadCortes: async (force = false) => {
      try {
        libs.updateState("load", true);
        const cached = localStorage.getItem("cortes");
        if (cached && cached.length > 0 && !force) {
          libs.updateState("cortes", JSON.parse(cached));
          return;
        }
        await delay(800);
        const apiCortes = await findAllCortes();
        libs.updateState("cortes", apiCortes);
        localStorage.setItem("cortes", JSON.stringify(apiCortes));
      } catch (err) {
        console.error("Erro ao carregar cortes:", err);
        libs.updateStates({ message: "Erro ao carregar cortes", status: 500 });
      } finally {
        libs.updateState("load", false);
      }
    },
    calcularPrevisao: (value: number, mode: "media" | "corte") => {
      if (mode === "corte") {
        const previsao = value * states.media;
        libs.updatePrevisaoFn({
          previsao
        });
        libs.updateCorteCoracaoFn({
          coracoes: value
        });
      } else {
        const previsao = value * states.corteCoracao.coracoes;
        libs.updatePrevisaoFn({
          previsao
        });
        libs.updateStates({
          media: value
        });
      }
    },
    calcularDataPrevisao: (data: Date) => {
      // Semana e ano do corte
      const semanacorte = getISOWeek(data);
      const anoCorte = data.getFullYear();

      // Buscar o tempo de previsão (em dias) com base no mês do corte
      const mes = data.getMonth() + 1;
      const dadoPrevisao = previsao.find(p => p.mes === mes);
      const diasPrevisao = dadoPrevisao ? dadoPrevisao.previsao : 0;

      // Calcular a data prevista (data corte + diasPrevisao)
      const dataPrevisao = addDays(data, diasPrevisao);
      console.log(dataPrevisao);
      // Extrair semana e ano da previsão
      const semanaprevisao = getISOWeek(dataPrevisao);
      const anoprevisao = dataPrevisao.getFullYear();
      console.log(anoprevisao);

      libs.updateCorteCoracaoFn({
        datacorte: data,
        semana: semanacorte,
        ano: anoCorte
      });

      libs.updatePrevisaoFn({
        semana: semanaprevisao,
        ano: anoprevisao
      });
    },
    updateCorteCoracaoFn: function (values: Partial<CorteCoracao>): void {
      setStates(prev => ({
        ...prev,
        corteCoracao: {
          ...prev.corteCoracao,
          ...values
        }
      }));
    },
    updatePrevisaoFn: function (values: Partial<Previsao>): void {
      setStates(prev => ({
        ...prev,
        previsao: {
          ...prev.previsao,
          ...values
        }
      }));
    },
    agregarCortes: function (): void {
      libs.updateStates({
        cortesAgregados: [states.corteCoracao, ...states.cortesAgregados],
        corteCoracao: setupCorteCoracao,
        previsao: setupPrevisao,
        media: 0
      })
    }
  };

  const previsao = [
    { mes: 1, previsao: 77 },
    { mes: 2, previsao: 84 },
    { mes: 3, previsao: 91 },
    { mes: 4, previsao: 91 },
    { mes: 5, previsao: 91 },
    { mes: 6, previsao: 91 },
    { mes: 7, previsao: 91 },
    { mes: 8, previsao: 84 },
    { mes: 9, previsao: 84 },
    { mes: 10, previsao: 77 },
    { mes: 11, previsao: 77 },
    { mes: 12, previsao: 77 },
  ]
  return <Context.Provider value={{ states, libs }}>{children}</Context.Provider>;
};

export const useCorteCoracoes = () => {
  const context = useContext(Context);
  if (!context) throw new Error("useCorteCoracoes deve ser usado dentro de CorteCoracoesProvider");
  return context;
};

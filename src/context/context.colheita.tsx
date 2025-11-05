'use client'

import { createContext, useContext, useState, ReactNode } from "react";
import { delay } from "@/lib/delay";
import { Colheita, LibsColheitasContext, PropsColheitasContext, StatesColheitasContext } from "@/types/types.colheita";
import { setupStatesColheitas } from "@/setups/setup.states.colheitas";
import { createUpdateColheitas, findAllColheitas } from "@/service/colheita.service";
import { getISOWeek } from "date-fns";


const Context = createContext<PropsColheitasContext | undefined>(undefined);

export const ColheitasProvider = ({ children }: { children: ReactNode }) => {
  const [states, setStates] = useState<StatesColheitasContext>(setupStatesColheitas);

  const libs: LibsColheitasContext = {
    openModal: function (): void {
      libs.updateState("isOpen", true);
    },
    closeModal: function (): void {
      libs.updateState("isOpen", false);
    },
    updateState: <K extends keyof StatesColheitasContext>(key: K, value: StatesColheitasContext[K]) => {
      setStates(prev => ({ ...prev, [key]: value }));
    },
    updateStates: (values: Partial<StatesColheitasContext>) => {
      setStates(prev => ({ ...prev, ...values }));
    },
    statusForVariant: (status: number) => {
      switch (status) {
        case 200:
          return "success";
        case 400:
          return "warning";
        case 500:
          return "error";
        default:
          return "info";
      }
    },
    updateColheita: function <K extends keyof Colheita>(key: K, value: Colheita[K]): void {
      setStates(prev => ({
        ...prev,
        colheita: {
          ...prev.colheita,
          [key]: value,
        },
      }));
    },
    createUpdateColheita: async (mode: "create" | "update") => {
      libs.updateState("load", true);
      try {
        await delay();
        const response = await createUpdateColheitas(mode, states.colheita);
        libs.updateStates({
          ...response,
          load: false,
        });
        await delay(1500);
        if (response.status === 200 && response.colheita) {
          const cached = localStorage.getItem("colheitas");
          const colheitas: Colheita[] = cached ? JSON.parse(cached) : [];

          if (mode === "create") {
            colheitas.push({ ...response.colheita, area: states.colheita.area });
          } else if (mode === "update") {
            const idx = colheitas.findIndex(c => c.idcolheita === response.colheita.idcolheita);
            if (idx !== -1) {
              colheitas[idx] = { ...response.colheita, area: states.colheita.area };
            } else {
              colheitas.push({ ...response.colheita, area: states.colheita.area });
            }
          }

          localStorage.setItem("colheitas", JSON.stringify(colheitas));

          libs.updateStates({
            colheitas: colheitas,
            isOpen: false,
          });
        }

        libs.updateState("message", "");
      } catch {
        libs.updateStates({
          status: 500,
          message: "Falha ao cadastrar a colheita!",
        });
        await delay(2000);
        libs.updateState("message", "");
      } finally {
        libs.updateState("load", false);
      }
    },
    validarColheita: function (): boolean {
      const { colheita } = states;
      if (colheita.mes <= 0 ||
        colheita.ano <= 0 ||
        colheita.semana <= 0 ||
        colheita.cxs <= 0 ||
        colheita.cachos <= 0 ||
        !colheita.area?.idarea)
        return false;
      return true;
    },
    compararColheita: function (): boolean {
      const { colheita, colheitaSelecionada } = states;
      return (
        colheita.mes === colheitaSelecionada.mes &&
        colheita.ano === colheitaSelecionada.ano &&
        colheita.semana === colheitaSelecionada.semana &&
        colheita.cxs === colheitaSelecionada.cxs &&
        colheita.cachos === colheitaSelecionada.cachos &&
        colheita.pesocx === colheitaSelecionada.pesocx &&
        colheita.media === colheitaSelecionada.media &&
        colheita.area?.idarea === colheitaSelecionada.area?.idarea
      );
    },
    async loadColheitas(force = false) {
      try {
        libs.updateState("load", true);
        const cached = localStorage.getItem("colheitas");
        if (cached && cached.length > 0 && !force) {
          const colheitasLocal = JSON.parse(cached);
          libs.updateState("colheitas", colheitasLocal);
          return;
        }
        await delay(1000);
        const colheitasApi = await findAllColheitas();
        libs.updateState("colheitas", colheitasApi);
        localStorage.setItem("colheitas", JSON.stringify(colheitasApi));
      } catch (error) {
        console.error("Erro ao carregar as colheitas:", error);
        libs.updateStates({
          message: "Erro ao carregar as colheitas",
          status: 500,
        });
      } finally {
        libs.updateState("load", false);
      }
    },
    getMouthYear: function (data: Date): void {
      libs.updateColheita("ano", data.getFullYear())
      libs.updateColheita("semana", getISOWeek(data))
      libs.updateColheita("mes", data.getMonth() + 1)
      libs.updateColheita("data", data)
    },
    genDataValues: (value: number, type: "cxs" | "pesocx" | "cachos") => {
      let [media, kg] = [0, 0]
      switch (type) {
        case "cachos":
          media = states.colheita.cxs * states.colheita.pesocx / value
          kg = states.colheita.kgcolhidos
          break
        case "cxs":
          media = value * states.colheita.pesocx / states.colheita.cachos
          kg = states.colheita.pesocx * value
          break
        case "pesocx":
          media = states.colheita.cxs * value / states.colheita.cachos
          kg = states.colheita.cxs * value
          break
      }
      libs.updateColheita(type, value)
      libs.updateColheita("kgcolhidos", kg)
      libs.updateColheita("media", media)
    }
  };

  return <Context.Provider value={{ states, libs }}>{children}</Context.Provider>;
};

export const useColheitas = () => {
  const context = useContext(Context);
  if (!context) {
    throw new Error("useColheitas deve ser usado dentro de ColheitasProvider");
  }
  return context;
};

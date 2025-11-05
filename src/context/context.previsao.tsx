// src/context/context.cortecoracoes.tsx
'use client'

import { delay } from "@/lib/delay";
import { findAllPrevisoes } from "@/service/previsoes.service";
import { setupStatesPrevisao } from "@/setups/setup.states.previoes";
import { LibsPrevisoesContext, PropsPrevisoesContext, StatesPrevisoesContext } from "@/types/types.previsao";
import { createContext, ReactNode, useContext, useState } from "react";

const Context = createContext<PropsPrevisoesContext | undefined>(undefined);

export const PrevisoesProvider = ({ children }: { children: ReactNode }) => {
  const [states, setStates] = useState<StatesPrevisoesContext>(setupStatesPrevisao);

  const libs: LibsPrevisoesContext = {
    updateState: <K extends keyof StatesPrevisoesContext>(key: K, value: StatesPrevisoesContext[K]) => {
      setStates(prev => ({ ...prev, [key]: value }));
    },
    loadPrevisoes: async (force = false) => {
      try {
        libs.updateState("load", true);
        const cached = localStorage.getItem("previsoes");
        if (cached && cached.length > 0 && !force) {
          libs.updateState("previsoes", JSON.parse(cached));
          return;
        }
        await delay(800);
        const apiCortes = await findAllPrevisoes();
        libs.updateState("previsoes", apiCortes);
        localStorage.setItem("previsoes", JSON.stringify(apiCortes));
      } catch (err) {
        console.error("Erro ao carregar previsoes:", err);
      } finally {
        libs.updateState("load", false);
      }
    },
    
  };


  return <Context.Provider value={{ states, libs }}>{children}</Context.Provider>;
};

export const usePrevisoes = () => {
  const context = useContext(Context);
  if (!context) throw new Error("usePrevisoes deve ser usado dentro de PrevisoesProvider");
  return context;
};

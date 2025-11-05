import { Previsao, StatesPrevisoesContext } from "@/types/types.previsao";
import { setupArea } from "./setup.states.areas";
import { setupFita } from "./setup.state.fitas";

export const previsao: Previsao = {
    idprevisao: 0,
    previsao: 0,
    semana: 0,
    ano: 0,
    area: setupArea,
    fita: setupFita
}

export const setupStatesPrevisao: StatesPrevisoesContext = {
    mode: "",
    load: false,
    message: "",
    previsoes: [],
    status: 0
}

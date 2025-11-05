import { FiltroMes, StatesTonHectContext, TonHectares } from "@/types/types.dashboard.ton.hect";

export const setupTonHect: TonHectares = {
    totalkg: 0,
    area: "",
    mes: 0
}

export const setupFiltroMes: FiltroMes = {
    mes: 0,
    nome: ""
}

export const setupStatesTonHect: StatesTonHectContext = {
    mode: "create",
    load: false,
    message: "",
    tonHectares: [],
    tonHectaresFiltered: [],
    filtroMes: setupFiltroMes,
    isOpen: false
}
import {  Inventario, Params, StatesInventContext } from "@/types/types.dashboard.invent";

export const setupDataPrev: Inventario = {
    idinventario: 0,
    idarea: 0,
    area: "",
    lote: "",
    fita: "",
    cor: "",
    total: 0,
    idfita: 0,
}

export const setupParams: Params = {
    idparam: 0,
    ano: 0,
    meta: 0,
    percenmeta: 0,
    colhido: 0,
    previsto: 0,
    mediacacho: 0,
    coracoescorte: 0,
    cachoscolhids: 0
}

export const setupStatesInvent: StatesInventContext = {
    mode: "create",
    load: false,
    message: "",
    data: [],
    dataFiltered: [],
    isOpen: false,
    status: 0,
    caixas: 0,
    toneladas: 0,
    cachos: 0,
    pesocx: 15,
    filtrosLote: [],
    filtrosArea: [],
    filtrosFita: [
        "Amarela"
    ],
    params: setupParams
}

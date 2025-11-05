export interface Inventario {
    idinventario: number;
    idarea: number,
    idfita: number
    area: string
    lote: string,
    fita: string,
    cor: string,
    total: number
};

export interface Params {
    idparam: number,
    ano: number,
    meta: number,
    percenmeta: number,
    colhido: number,
    previsto: number,
    mediacacho: number,
    coracoescorte: number,
    cachoscolhids: number
}

export interface ApiResumo {
    inventario: Inventario[],
    params: Params
}

export interface StatesInventContext {
    mode: "create" | "update",
    load: boolean,
    message: string,
    data: Inventario[],
    dataFiltered: Inventario[],
    isOpen: boolean
    status: number,
    caixas: number,
    toneladas: number,
    cachos: number,
    pesocx: number,
    filtrosLote: string[],
    filtrosArea: string[],
    filtrosFita: string[],
    params: Params
}

export interface LibsInventContext {
    updateState: <K extends keyof StatesInventContext>(key: K, value: StatesInventContext[K]) => void
    updateStates: (values: Partial<StatesInventContext>) => void
    loadInventario: (force: boolean) => Promise<void>
    openModal: () => void
    closeModal: () => void
    filterInventario: (data?: Inventario[], load?: boolean, media?: number) => void
    updateFilters: (mode: "Fita" | "Area" | "Lote", value: string, action: "remove" | "add") => void
    removeFilters: (mode: "Fita" | "Area" | "Lote" | "All") => void
    calcKPIs: (inventario: Inventario[], media?: number, load?: boolean, pesocx?: number) => void
}

export interface PropsInventContext {
    states: StatesInventContext
    libs: LibsInventContext
}

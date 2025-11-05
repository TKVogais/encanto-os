export interface TonHectares {
   totalkg: number,
   area: string,
   mes: number
};

export interface TonHectaresFiltered {
   totalkg: number,
   area: string,
};

export interface FiltroMes {
   mes:number,
   nome: string
}

export interface StatesTonHectContext {
   mode: "create" | "update",
   load: boolean,
   message: string,
   tonHectares: TonHectares[]
   tonHectaresFiltered: TonHectaresFiltered[]
   filtroMes: FiltroMes,
   isOpen: boolean
}

export interface LibsTonHectContext {
   updateState: <K extends keyof StatesTonHectContext>(key: K, value: StatesTonHectContext[K]) => void
   updateStates: (values: Partial<StatesTonHectContext>) => void
   loadTonHect: (force: boolean) => Promise<void>
   openModal: () => void
   closeModal: () => void
   filterTonHect: (data?: TonHectares[], filtro?: FiltroMes) => void
}


export interface PropsTonHectContext {
   states: StatesTonHectContext
   libs: LibsTonHectContext
}

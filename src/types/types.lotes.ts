
export interface Lote {
   idlote: number,
   lote: string,
   descricao: string
}

export interface StatesLotesContext {
   mode: string,
   load: boolean,
   message: string,
   lote: Lote,
   loteSelecionado: Lote,
   lotes: Lote[],
   status: number,
   isOpen: boolean
}

export interface LibsLotesContext {
   updateState: <K extends keyof StatesLotesContext>(key: K, value: StatesLotesContext[K]) => void
   updateStates: (values: Partial<StatesLotesContext>) => void
   updateLote: <K extends keyof Lote>(key: K, value: Lote[K]) => void;
   createUpdateLote: (mode: "create" | "update", closeModal?: () => void) => void;
   statusForVariant: (status: number) => "success" | "warning" | "error" | "info"
   validarLote: () => boolean
   compararLote: () => boolean
   openModal: () => void
   closeModal: () => void
   loadLotes: (force: boolean) => Promise<void>
}

export interface PropsLotesContext {
   states: StatesLotesContext
   libs: LibsLotesContext
}
import { Lote } from "./types.lotes";

export interface Area {
   idarea: number,
   area: string,
   lote: Lote
   hect: number
   hectplant: number
   plantas: number
}

export interface StatesAreasContext {
   mode: string,
   load: boolean,
   message: string,
   area: Area,
   areaSelecionada: Area,
   areas: Area[],
   status: number,
   adicionarLote: boolean
   isOpen: boolean
}

export interface LibsAreasContext {
   updateState: <K extends keyof StatesAreasContext>(key: K, value: StatesAreasContext[K]) => void
   updateStates: (values: Partial<StatesAreasContext>) => void
   updateArea: <K extends keyof Area>(key: K, value: Area[K]) => void;
   createUpdateArea: (mode: "create" | "update", lote: Lote) => void;
   statusForVariant: (status: number) => "success" | "warning" | "error" | "info"
   validarArea: () => boolean
   compararArea: () => boolean
   openModal: () => void
   closeModal: () => void
   loadAreas: (force: boolean)=> Promise<void>
}

export interface PropsAreasContext {
   states: StatesAreasContext
   libs: LibsAreasContext
}
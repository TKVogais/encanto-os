import { Area } from "./types.areas"

// types/types.mediasareas.ts
export interface MediaArea {
  idmediaarea: number
  media: number
  idarea: number
  status: string // "S" | "NS"
  area: Area
}

export interface StatesMediasAreasContext {
  mode: string
  load: boolean
  message: string
  mediaArea: MediaArea
  mediaAreaSelecionada: MediaArea
  mediasAreas: MediaArea[]
  status: number
  isOpen: boolean
}

export interface LibsMediasAreasContext {
  updateState: <K extends keyof StatesMediasAreasContext>(key: K, value: StatesMediasAreasContext[K]) => void
  updateStates: (values: Partial<StatesMediasAreasContext>) => void
  updateMediaArea: <K extends keyof MediaArea>(key: K, value: MediaArea[K]) => void
  createUpdateMediaArea: (mode: "create" | "update") => Promise<void>
  statusForVariant: (status: number) => "success" | "warning" | "error" | "info"
  validarMediaArea: () => boolean
  compararMediaArea: () => boolean
  openModal: () => void
  closeModal: () => void
  loadMediasAreas: (force?: boolean) => Promise<void>
}

export interface PropsMediasAreasContext {
  states: StatesMediasAreasContext
  libs: LibsMediasAreasContext
}

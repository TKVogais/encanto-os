export interface Fita {
  idfita: number
  fita: string
  hex: string
}

export interface StatesFitasContext {
  mode: string
  load: boolean
  message: string
  fita: Fita
  fitaSelecionada: Fita
  fitas: Fita[]
  status: number
  isOpen: boolean
}

export interface LibsFitasContext {
  updateState: <K extends keyof StatesFitasContext>(key: K, value: StatesFitasContext[K]) => void
  updateStates: (values: Partial<StatesFitasContext>) => void
  updateFita: <K extends keyof Fita>(key: K, value: Fita[K]) => void;
  createUpdateFita: (mode: "create" | "update") => Promise<void>
  statusForVariant: (status: number) => "success" | "warning" | "error" | "info"
  validarFita: () => boolean
  compararFita: () => boolean
  openModal: () => void
  closeModal: () => void
  loadFitas: (force?: boolean) => Promise<void>
}

export interface PropsFitasContext {
  states: StatesFitasContext
  libs: LibsFitasContext
}

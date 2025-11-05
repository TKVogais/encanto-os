import { Fita, StatesFitasContext } from "@/types/types.fitas"

export const setupFita: Fita = {
  idfita: 0,
  fita: "",
  hex: ""
}

export const setupStatesFitas: StatesFitasContext = {
  mode: "",
  load: false,
  message: "",
  fita: setupFita,
  fitaSelecionada: setupFita,
  fitas: [],
  status: 0,
  isOpen: false
}

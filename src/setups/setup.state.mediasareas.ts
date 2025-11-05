// setups/setup.states.mediasareas.ts
import { MediaArea, StatesMediasAreasContext } from "@/types/types.mediasareas"
import { setupArea } from "./setup.states.areas"

export const setupMediaArea: MediaArea = {
  idmediaarea: 0,
  media: 0,
  idarea: 0,
  status: "NS",
  area: setupArea
}

export const setupStatesMediasAreas: StatesMediasAreasContext = {
  mode: "",
  load: false,
  message: "",
  mediaArea: setupMediaArea,
  mediaAreaSelecionada: setupMediaArea,
  mediasAreas: [],
  status: 0,
  isOpen: false
}

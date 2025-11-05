import { Area, StatesAreasContext } from "@/types/types.areas";
import { setupLote } from "./setup.states.lotes";

export const setupArea: Area = {
   idarea: 0,
   area: "",
   lote: setupLote,
   hect: 0,
   hectplant: 0,
   plantas: 0
}


   
export const setupStatesAreas: StatesAreasContext = {
   mode: "",
   load: false,
   message: "",
   area: setupArea,
   areaSelecionada: setupArea,
   areas: [],
   status: 0,
   adicionarLote: false,
   isOpen: false
}
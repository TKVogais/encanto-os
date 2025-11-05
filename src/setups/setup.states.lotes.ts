import { Lote, StatesLotesContext } from "@/types/types.lotes";

export const setupLote: Lote = {
   idlote: 0,
   lote: "",
   descricao: ""
}

export const setupStatesLotes: StatesLotesContext = {
   mode: "",
   load: false,
   message: "",
   lote: setupLote,
   loteSelecionado: setupLote,
   lotes: [],
   status: 0,
   isOpen: false
}


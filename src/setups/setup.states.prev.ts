import { AnoData, StatesPrevContext } from "@/types/types.dashboard.previsao"

export const setupDataPrev: AnoData = {
  ano: 0,
  semanas: []
}

export const setupStatesPrev: StatesPrevContext = {
  mode: "create",
  load: false,
  message: "",
  data: [],
  isOpen: false,
  status: 0,
  meta: 0,
  previsto: 0,
  colhido: 0,
  percentmeta: 0,
  mediacachos: 0,
  dataprevrealizado: [],
  prevTrim: 0,
  cachoscortados: 0,
  cachoscolhidos: 0,
  coracoes: [],
  coracoesFiltered: [],
  filtroSemana: 0
}

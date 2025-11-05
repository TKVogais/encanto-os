import { Colheita, StatesColheitasContext } from "@/types/types.colheita";
import { setupArea } from "./setup.states.areas";

export const setupColheita: Colheita = {
  idcolheita: 0,
  mes: 0,
  semana: 0,
  ano: 0,
  cxs: 0,
  cachos: 0,
  pesocx: 0,
  kgcolhidos: 0,
  media: 0,
  area: setupArea,
  data: new Date()
};

export const setupStatesColheitas: StatesColheitasContext = {
  mode: "",
  load: false,
  message: "",
  colheita: setupColheita,
  colheitaSelecionada: setupColheita,
  colheitas: [],
  status: 0,
  adicionarArea: false,
  isOpen: false,
};

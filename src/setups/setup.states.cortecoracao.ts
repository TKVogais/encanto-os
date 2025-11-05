import { CorteCoracao, Previsao, StatesCorteCoracoesContext } from "@/types/types.corte.coracao";

export const setupCorteCoracao: CorteCoracao = {
  idcortecoracao: 0,
  datacorte: new Date().toISOString().slice(0, 10), // YYYY-MM-DD
  coracoes: 0,
  semana: 0,
  ano: new Date().getFullYear(),
  anoprevisao: undefined,
  semanaprevisao: undefined,
  previsao: undefined,
  area: undefined,
  fita: undefined
};


export const setupPrevisao: Previsao = {
  idcortecoracao: 0,
  previsao: 0,
  semana: 0,
  ano: 0
}

export const setupStatesCorteCoracoes: StatesCorteCoracoesContext = {
  mode: "",
  load: false,
  message: "",
  corteCoracao: setupCorteCoracao,
  corteCoracaoSelecionado: setupCorteCoracao,
  cortes: [],
  status: 0,
  isOpen: false,
  previsao: setupPrevisao,
  media: 0,
  cortesAgregados: [],
  modeModal: "form"
};

// src/types/types.cortecoracoes.ts
import { Area } from "./types.areas";
import { Fita } from "./types.fitas";

export interface CorteCoracao {
  idcortecoracao: number;
  datacorte: string | Date;
  coracoes: number;
  semana: number;
  ano: number;
  anoprevisao?: number;
  semanaprevisao?: number;
  previsao?: number;
  area?: Area;
  fita?: Fita;
}
export interface Previsao {
  idcortecoracao: number;
  previsao: number;
  semana: number;
  ano: number;
  area?: Area;
  fita?: Fita;
}

export interface StatesCorteCoracoesContext {
  mode: string;
  load: boolean;
  message: string;
  corteCoracao: CorteCoracao;
  previsao: Previsao
  corteCoracaoSelecionado: CorteCoracao;
  cortes: CorteCoracao[];
  cortesAgregados: CorteCoracao[]
  status: number;
  isOpen: boolean;
  media: number,
  modeModal: "form" | "list" | "editAgreg"
}

export interface LibsCorteCoracoesContext {
  updateState: <K extends keyof StatesCorteCoracoesContext>(key: K, value: StatesCorteCoracoesContext[K]) => void;
  updateStates: (values: Partial<StatesCorteCoracoesContext>) => void;
  updateCorte: <K extends keyof CorteCoracao>(key: K, value: CorteCoracao[K]) => void;
  createUpdateCorte: (mode: "create" | "update") => Promise<void>;
  statusForVariant: (status: number) => "success" | "warning" | "error" | "info";
  validarCorte: () => boolean;
  compararCorte: () => boolean;
  openModal: () => void;
  closeModal: () => void;
  calcularDataPrevisao: (data: Date) => void;
  calcularPrevisao: (value: number, mode: "media" | "corte") => void;
  loadCortes: (force?: boolean) => Promise<void>;
  updateCorteCoracaoFn: (values: Partial<CorteCoracao>) => void
  updatePrevisaoFn: (values: Partial<Previsao>) => void
  agregarCortes: () => void
}

export interface PropsCorteCoracoesContext {
  states: StatesCorteCoracoesContext;
  libs: LibsCorteCoracoesContext;
}

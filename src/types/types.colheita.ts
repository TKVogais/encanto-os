import { Area } from "./types.areas";

export interface Colheita {
  idcolheita: number;
  mes: number;
  semana: number;
  data: Date
  ano: number;
  cxs: number;
  cachos: number;
  pesocx: number;
  kgcolhidos: number;
  media: number;
  area: Area;
}

export interface StatesColheitasContext {
  mode: string;
  load: boolean;
  message: string;
  colheita: Colheita;
  colheitaSelecionada: Colheita;
  colheitas: Colheita[];
  status: number;
  adicionarArea: boolean;
  isOpen: boolean;
}

export interface LibsColheitasContext {
  updateState: <K extends keyof StatesColheitasContext>(key: K, value: StatesColheitasContext[K]) => void;
  updateStates: (values: Partial<StatesColheitasContext>) => void;
  updateColheita: <K extends keyof Colheita>(key: K, value: Colheita[K]) => void;
  createUpdateColheita: (mode: "create" | "update", area: Area) => void;
  statusForVariant: (status: number) => "success" | "warning" | "error" | "info";
  validarColheita: () => boolean;
  compararColheita: () => boolean;
  openModal: () => void;
  closeModal: () => void;
  loadColheitas: (force: boolean) => Promise<void>;
  getMouthYear: (data: Date) => void
  genDataValues: (value: number, type: "cxs" | "cachos" | "pesocx") => void
}

export interface PropsColheitasContext {
  states: StatesColheitasContext;
  libs: LibsColheitasContext;
}

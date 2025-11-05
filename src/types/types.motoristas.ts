import { Person } from "./types.person";

export interface Motorista {
   idmotorista: number,
   cnh: string,
   pessoa: Person
}

export interface StatesMotoristasContext {
   mode: string,
   load: boolean,
   message: string,
   motorista: Motorista,
   motoristaSelecionado: Motorista,
   motoristas: Motorista[],
   status: number,
   adicionarPessoa: boolean
}

export interface LibsMotoristasContext {
   updateState: <K extends keyof StatesMotoristasContext>(key: K, value: StatesMotoristasContext[K]) => void
   updateStates: (values: Partial<StatesMotoristasContext>) => void
   updateMotorista: <K extends keyof Motorista>(key: K, value: Motorista[K]) => void;
   createUpdateMotorista: (mode: "create" | "update", closeModal?: () => void) => void;
   statusForVariant: (status: number) => "success" | "warning" | "error" | "info"
   validarMotorista: () => boolean
   compararMotorista: () => boolean
}

export interface PropsMotoristasContext {
   states: StatesMotoristasContext
   libs: LibsMotoristasContext
}
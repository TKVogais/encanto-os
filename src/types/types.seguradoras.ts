import { Person } from "./types.person";

export interface Seguradora {
   idseguradora: number,
   pessoa: Person
}
//sc = States Context
export interface scSeguradora{
   mode: string,
   load: boolean,
   message: string,
   seguradora: Seguradora,
   seguradoraSelecionada: Seguradora,
   seguradoras: Seguradora[],
   status: number,
   adicionarPessoa: boolean
}
//lc = Libs Context
export interface lcSeguradora {
   updateState: <K extends keyof scSeguradora>(key: K, value: scSeguradora[K]) => void
   updateStates: (values: Partial<scSeguradora>) => void
   updateSeguradora: <K extends keyof Seguradora>(key: K, value: Seguradora[K]) => void;
   createUpdateSeguradora: (mode: "create" | "update", closeModal?: () => void) => void;
   statusForVariant: (status: number) => "success" | "warning" | "error" | "info"
   validarSeguradora: () => boolean
   compararSeguradora: () => boolean
}
//pc = Props Context
export interface pcSeguradora {
   states: scSeguradora
   libs: lcSeguradora
}
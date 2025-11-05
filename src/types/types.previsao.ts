import { Area } from "./types.areas";
import { Fita } from "./types.fitas";

export interface Previsao {
   idprevisao: number,
   previsao: number
   semana: number
   ano: number,
   area: Partial<Area>
   fita: Partial<Fita>
}

export interface StatesPrevisoesContext {
   mode: string,
   load: boolean,
   message: string,
   previsoes: Previsao[],
   status: number
}

export interface LibsPrevisoesContext {
   updateState: <K extends keyof StatesPrevisoesContext>(key: K, value: StatesPrevisoesContext[K]) => void
   loadPrevisoes: (force: boolean)=> Promise<void>
}

export interface PropsPrevisoesContext {
   states: StatesPrevisoesContext
   libs: LibsPrevisoesContext
}
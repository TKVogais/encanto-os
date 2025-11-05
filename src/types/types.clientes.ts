import { Person } from "./types.person";

export interface Cliente {
   idcliente: number,
   pessoa: Person,
   fantasia: string,
   desconto: number,
   icms: number,
   distancia: number,
   funrural: number
   seguro: number
}
//sc = States Context
export interface scCliente {
   mode: string,
   load: boolean,
   message: string,
   cliente: Cliente,
   clienteSelecionado: Cliente,
   clientes: Cliente[],
   status: number,
   adicionarPessoa: boolean
}
//lc = Libs Context
export interface lcCLiente {
   updateState: <K extends keyof scCliente>(key: K, value: scCliente[K]) => void
   updateStates: (values: Partial<scCliente>) => void
   updateCliente: <K extends keyof Cliente>(key: K, value: Cliente[K]) => void;
   createUpdateCliente: (mode: "create" | "update", closeModal?: () => void) => void;
   statusForVariant: (status: number) => "success" | "warning" | "error" | "info"
   validarCliente: () => boolean
   compararCliente: () => boolean
}
//pc = Props Context
export interface pcClientes {
   states: scCliente
   libs: lcCLiente
}
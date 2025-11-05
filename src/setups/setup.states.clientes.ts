import { Cliente, scCliente } from "@/types/types.clientes";
import { setupPerson } from "./setup.states.person";

export const setupCliente: Cliente = {
   idcliente: 0,
   pessoa: setupPerson,
   fantasia: "",
   desconto: 0,
   icms: 0,
   distancia: 0,
   funrural: 0,
   seguro: 0
}

export const setupClientes: Cliente[] = [
]


export const setupStatesClientes: scCliente = {
   mode: "",
   load: false,
   message: "",
   cliente: setupCliente,
   clienteSelecionado: setupCliente,
   clientes: setupClientes,
   status: 0,
   adicionarPessoa: false
}
import { Motorista, StatesMotoristasContext } from "@/types/types.motoristas";
import { setupPerson } from "./setup.states.person";

export const setupMotorista: Motorista = {
   idmotorista: 0,
   cnh: "",
   pessoa: setupPerson
}

export const setupMotoristas: Motorista[] = [
   
];

export const setupStatesMotoristas: StatesMotoristasContext = {
   mode: "",
   load: false,
   message: "",
   motorista: setupMotorista,
   motoristaSelecionado: setupMotorista,
   motoristas: setupMotoristas,
   status: 0,
   adicionarPessoa: false
}


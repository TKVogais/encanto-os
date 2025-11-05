import { setupPerson } from "./setup.states.person";
import { scSeguradora, Seguradora } from "@/types/types.seguradoras";

export const setupSeguradora: Seguradora = {
   idseguradora: 0,
   pessoa: setupPerson
}

export const setupStatesSeguradora: scSeguradora = {
   mode: "",
   load: false,
   message: "",
   seguradora: setupSeguradora,
   seguradoraSelecionada: setupSeguradora,
   seguradoras: [],
   status: 0,
   adicionarPessoa: false
}


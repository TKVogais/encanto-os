import { StatesVeiculosContext, Veiculo } from "@/types/types.veiculos";
import { setupPerson } from "./setup.states.person";

export const setupVeiculo: Veiculo = {
   idveiculo: 0,
   placa: "",
   proprietario: setupPerson,
   descricao: "",
   anofabric: 0,
   rntrc: "",
   tipocarroceria: "",
   tiporodado: "",
   capacidade: "",
   tara: "",
   marca: "",
   renavam: ""
}

export const setupStatesVeiculos: StatesVeiculosContext = {
   mode: "",
   load: false,
   message: "",
   veiculo: setupVeiculo,
   veiculoSelecionado: setupVeiculo,
   veiculos: [],
   status: 0,
   adicionarPessoa: false
}


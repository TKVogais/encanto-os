import { Person, StatesPersonContext } from "@/types/types.person";

export const setupPerson: Person = {
  idpessoa: 0,
  name: "",
  sobrenome: "",
  tipopessoa: "J",
  cpfcnpj: "",
  logradouro: "",
  cep: "",
  cidade: "",
  estado: "",
  numero: "",
  email: "",
  telefone: "",
  urlimage: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSIEY21qcAFAMli4-I8OVcd9C-BmszpY1MqnA&s",
  datanasc: new Date(),
  estadocivil: "",
  bairro: ""
}



export const setupStatesPerson: StatesPersonContext = {
  mode: "update",
  load: false,
  message: "",
  status: 0,
  selectedPerson: setupPerson,
  person: setupPerson,
  persons: [],
  databank: false,
  isOpen: false
}
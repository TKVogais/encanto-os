import { StatesUsuariosContext, Usuario } from "@/types/types.users";
import { setupPerson } from "./setup.states.person";

export const setupUsuario: Usuario = {
   idusuario: 0,
   usuario: "",
   senha: "",
   permissoes: [],
   pessoa: setupPerson,
   status: "Ativo",
   tipousuario: "Funcionário"
}

export const setupStatesUsuarios: StatesUsuariosContext = {
   mode: "create",
   load: false,
   message: "",
   usuario: setupUsuario,
   usuarioSelecionado: setupUsuario,
   usuarios: [],
   adicionarPessoa: false,
   adicionarDadosPagamento: false,
   status: 0,
   atualizarUsuarios: [],
   modalCreate: false,
   modalPermissoes: false,
   isOpen: false
}


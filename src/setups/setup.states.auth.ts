import { StatesAuthContext, UsuarioAuth } from "@/types/types.auth";


const setupUsuario: UsuarioAuth ={
   idusuario: 0,
   usuario: "",
   permissoes: [],
   pessoa: null,
   status: "",
   tipousuario: "",
   senha: ""
}

export const setupAuthContext: StatesAuthContext ={
   user: "",
   password: "",
   mode: "",
   load: false,
   message: "",
   status: 0,
   idusuario: 0,
   usuario: setupUsuario,
   permissoes: []
}


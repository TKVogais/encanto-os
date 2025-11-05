import { Permissao } from "./types.permissoes"
import { Person } from "./types.person"

export interface Usuario {
   idusuario: number,
   usuario: string,
   senha: string | undefined,
   permissoes: Permissao[],
   pessoa: Person,
   status: string,
   tipousuario: string
}

export interface StatesUsuariosContext {
   mode: string,
   load: boolean,
   message: string,
   usuario: Usuario,
   usuarioSelecionado: Usuario,
   usuarios: Usuario[],
   adicionarPessoa: boolean,
   adicionarDadosPagamento: boolean,
   status: number,
   atualizarUsuarios: Usuario[],
   modalCreate: boolean,
   modalPermissoes: boolean
   isOpen: boolean
}

export interface LibsUsuariosContext {
   updateState: <K extends keyof StatesUsuariosContext>(key: K, value: StatesUsuariosContext[K]) => void
   updateStates: (values: Partial<StatesUsuariosContext>) => void
   updateUsuario: <K extends keyof Usuario>(key: K, value: Usuario[K]) => void;
   createUpdateUsuario: (mode: "create" | "update", closeModal?: () => void) => void;
   statusForVariant: (status: number) => "success" | "warning" | "error" | "info"
   validarUsuario: () => boolean
   compararUsuarios: () => boolean
   openModal: () => void
   closeModal: () => void
   loadUsuarios: (force: boolean) => Promise<void>
   compararPermissoes: () => boolean
   updatePermissoes: ()=> Promise<void>
}

export interface PropsUsuariosContext {
   states: StatesUsuariosContext
   libs: LibsUsuariosContext
}
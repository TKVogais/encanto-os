import { Permissao, StatesPermissoesContext } from "@/types/types.permissoes"

export const setupPermissoes: Permissao = {
   idpermissao: 0,
   permissao: "",
   descricao: "",
}

export const permissoes: Permissao[] = [
  {
    idpermissao: 1,
    permissao: "LER_USUARIOS",
    descricao: "Permite visualizar a lista de usuários",
  },
  {
    idpermissao: 2,
    permissao: "CRIAR_USUARIOS",
    descricao: "Permite criar novos usuários",
  },
  {
    idpermissao: 3,
    permissao: "EDITAR_USUARIOS",
    descricao: "Permite editar informações de usuários existentes",
  },
  {
    idpermissao: 4,
    permissao: "DELETAR_USUARIOS",
    descricao: "Permite remover usuários do sistema",
  },
  {
    idpermissao: 5,
    permissao: "GERENCIAR_PERMISSOES",
    descricao: "Permite alterar permissões de outros usuários",
  },
];


export const setupStatesPermissoes: StatesPermissoesContext = {
  mode: "create",
  load: false,
  message: "",
  status: 0,
  permissaoSelecionada: setupPermissoes,
  permissao: setupPermissoes,
  permissoes: [],
  isOpen: false,
  alteracaoPermissoes: []
}


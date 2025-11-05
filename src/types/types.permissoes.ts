export interface Permissao {
   idpermissao: number,
   permissao: string,
   descricao: string,
}

export interface StatesPermissoesContext {
   mode: "create" | "update",
   load: boolean,
   message: string,
   status: number,
   permissaoSelecionada: Permissao
   permissao: Permissao
   permissoes: Permissao[],
   alteracaoPermissoes: Permissao[]
   isOpen: boolean
}

export interface LibsPermissoesContext {
   updateState: <K extends keyof StatesPermissoesContext>(key: K, value: StatesPermissoesContext[K]) => void
   updateStates: (values: Partial<StatesPermissoesContext>) => void
   statusForVariant: (status: number) => "success" | "warning" | "error" | "info",
   updatePermissao: <K extends keyof Permissao>(key: K, value: Permissao[K]) => void
   createUpdatePermissao: (mode: "create" | "update", closeModal?: () => void) => void
   loadPermissoes: (force: boolean) => Promise<void>
   openModal: () => void
   closeModal: () => void
}

export interface PropsPermissoesContext {
   states: StatesPermissoesContext
   libs: LibsPermissoesContext
}
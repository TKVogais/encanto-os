
export type Permissao = {
   idpermissao: number;
   permissao: string;
   descricao: string;
};

export type Pessoa = {
   idpessoa: number;
   name: string;
   email: string;
   urlimage: string;
   sobrenome: string;
};

export type UsuarioAuth = {
   idusuario: number;
   usuario: string;
   permissoes: Permissao[];
   pessoa: Pessoa | null; // pode ser null se não tiver pessoa associada
   status: string;
   tipousuario: string;
   senha: string;
};

export interface StatesAuthContext {
   user: string,
   password: string,
   mode: string,
   load: boolean,
   message: string,
   status: number,
   idusuario: number
   usuario: UsuarioAuth
   permissoes: Permissao[]
}

export interface LibsAuthContext {
   updateState: <K extends keyof StatesAuthContext>(key: K, value: StatesAuthContext[K]) => void
   updateStates: (values: Partial<StatesAuthContext>) => void
   login: (user: string, password: string) => void
   statusForVariant: (status: number) => "success" | "warning" | "error" | "info"
   logout: () => void
   loadDataUser: () => Promise<void>
   loadUserAuth: () => Promise<void>
}

export interface PropsAuthContext {
   states: StatesAuthContext
   libs: LibsAuthContext
}
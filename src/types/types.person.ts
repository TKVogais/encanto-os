export interface Person {
   idpessoa: number,
   name: string,
   sobrenome: string,
   tipopessoa: string,
   cpfcnpj: string,
   logradouro: string,
   cep: string,
   cidade: string,
   estado: string,
   numero: string,
   email: string,
   telefone: string,
   urlimage: string
   datanasc: Date
   estadocivil: string
   bairro: string
}

export interface StatesPersonContext {
   mode: "create" | "update",
   load: boolean,
   message: string,
   status: number,
   selectedPerson: Person
   person: Person
   persons: Person[],
   databank: boolean
   isOpen: boolean
}

export interface LibsPersonContext {
   updateState: <K extends keyof StatesPersonContext>(key: K, value: StatesPersonContext[K]) => void;
   updateStates: (values: Partial<StatesPersonContext>) => void;
   statusForVariant: (status: number) => "success" | "warning" | "error" | "info";
   updatePerson: <K extends keyof Person>(key: K, value: Person[K]) => void;
   createUpdatePerson: (mode: "create" | "update", closeModal?: () => void) => void;
   validarPessoa: () => boolean
   compararPessoas: () => boolean
   validarDadosBancarios: () => boolean
   isButtonDisabledPessoas: () => boolean
   loadPessoas: (force: boolean) => Promise<void>
   openModal: () => void
   closeModal: () => void
}


export interface PropsPersonContext {
   states: StatesPersonContext
   libs: LibsPersonContext
}
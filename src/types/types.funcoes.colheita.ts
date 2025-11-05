
export interface FuncaoColheita {
   idfuncao: number,
   funcao: string,
   descricao: string
}

export interface StatesFuncoesColheitaContext {
   mode: string,
   load: boolean,
   message: string,
   funcao: FuncaoColheita,
   funcaoSelecionada: FuncaoColheita,
   funcoes: FuncaoColheita[],
   status: number
}

export interface LibsFuncoesContextColheita {
   updateState: <K extends keyof StatesFuncoesColheitaContext>(key: K, value: StatesFuncoesColheitaContext[K]) => void
   updateStates: (values: Partial<StatesFuncoesColheitaContext>) => void
   updateFuncaoColheita: <K extends keyof FuncaoColheita>(key: K, value: FuncaoColheita[K]) => void;
   createUpdateFuncaoColheita: (mode: "create" | "update", closeModal?: () => void) => void;
   statusForVariant: (status: number) => "success" | "warning" | "error" | "info"
   validarFuncaoColheita: () => boolean
   compararFuncaoColheita: () => boolean
}

export interface PropsFuncoesColheitaContext {
   states: StatesFuncoesColheitaContext
   libs: LibsFuncoesContextColheita
}
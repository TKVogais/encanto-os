import { FuncaoColheita, StatesFuncoesColheitaContext } from "@/types/types.funcoes.colheita";

export const setupFuncaoColheita: FuncaoColheita = {
   idfuncao: 0,
   funcao: "",
   descricao: ""
}


export const setupFuncoesColheita: FuncaoColheita[] = [
   {
      idfuncao: 1,
      funcao: "Embalador",
      descricao: "Responsável por organizar as frutas nas caixas."
   }
];

export const setupStatesFuncoesColheitaContext: StatesFuncoesColheitaContext = {
   mode: "",
   load: false,
   message: "",
   funcao: setupFuncaoColheita,
   funcaoSelecionada: setupFuncaoColheita,
   funcoes: setupFuncoesColheita,
   status: 0
}


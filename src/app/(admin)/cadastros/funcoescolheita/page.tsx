import { Metadata } from "next";
import { FuncoesColheitaProvider } from "@/context/context.funcoes.colheita";
import GerencimentoFuncoesColheita from "./_gerenciamento.funcoes.colheita";

export const metadata: Metadata = {
  title: "Encanto SO+ | Funções Colheita",
  description: "Página de gerenciamento das Funções de Colheita",
};

const providers = [FuncoesColheitaProvider]

const AppProviders = ({ children }: React.PropsWithChildren) => {
  return providers.reduceRight((acc, Provider) => {
    return <Provider>{acc}</Provider>
  }, children)
}

export default function Page() {
  return (
    <AppProviders>
      <GerencimentoFuncoesColheita />
    </AppProviders>
  )
}


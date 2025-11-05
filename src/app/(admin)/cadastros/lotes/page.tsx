import { Metadata } from "next";
import { LotesProvider } from "@/context/context.lotes";
import GerencimentoLotes from "./_gerenciamento.lotes";

export const metadata: Metadata = {
  title: "Encanto SO+ | Lotes",
  description: "Página de gerenciamento dos Lotes",
};

const providers = [LotesProvider]

const AppProviders = ({ children }: React.PropsWithChildren) => {
  return providers.reduceRight((acc, Provider) => {
    return <Provider>{acc}</Provider>
  }, children)
}

export default function Page() {
  return (
    <AppProviders>
     <GerencimentoLotes/>
    </AppProviders>
  )
}


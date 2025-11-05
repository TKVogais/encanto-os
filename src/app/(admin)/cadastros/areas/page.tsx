import { Metadata } from "next";
import { LotesProvider } from "@/context/context.lotes";
import { AreasProvider } from "@/context/context.area";
import GerenciamentoAreas from "./_gerenciamento.areas";

export const metadata: Metadata = {
  title: "Encanto SO+ | Áreas",
  description: "Página de gerenciamento das Áreas",
};

const providers = [AreasProvider, LotesProvider]

const AppProviders = ({ children }: React.PropsWithChildren) => {
  return providers.reduceRight((acc, Provider) => {
    return <Provider>{acc}</Provider>
  }, children)
}

export default function Page() {
  return (
    <AppProviders>
     <GerenciamentoAreas/>
    </AppProviders>
  )
}


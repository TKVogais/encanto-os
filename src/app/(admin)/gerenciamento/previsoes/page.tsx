import { Metadata } from "next";
import { AreasProvider } from "@/context/context.area";
import { FitasProvider } from "@/context/context.fitas";
import { PrevisoesProvider } from "@/context/context.previsao";
import GerenciamentoPrevisoes from "./_gerenciamento";

export const metadata: Metadata = {
  title: "Encanto SO+ | Previsões de Colheita",
  description: "Gerenciamento de previsões de colheita",
};



const providers = [AreasProvider, FitasProvider, PrevisoesProvider]

const AppProviders = ({ children }: React.PropsWithChildren) => {
  return providers.reduceRight((acc, Provider) => {
    return <Provider>{acc}</Provider>
  }, children)
}

export default function Page() {
  return (
    <AppProviders>
     <GerenciamentoPrevisoes />
    </AppProviders>
  )
}
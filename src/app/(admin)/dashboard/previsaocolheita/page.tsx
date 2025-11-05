import { Metadata } from "next";
import GraphPage from "./_gerenciamento";
import { PrevProvider } from "@/context/context.dashbord.prev";

export const metadata: Metadata = {
  title: "Encanto SO+ | Previsão de Colheita",
  description: "Gerenciamento de Previsão de Colheita",
};

const providers = [PrevProvider]

const AppProviders = ({ children }: React.PropsWithChildren) => {
  return providers.reduceRight((acc, Provider) => {
    return <Provider>{acc}</Provider>
  }, children)
}

export default function Page() {
  return (
    <AppProviders>
      <GraphPage />
    </AppProviders>
  )
}
// src/app/(admin)/cadastros/cortecoracoes/page.tsx
import { Metadata } from "next";
import GraphPage from "./_gerenciamento";
import { TonHectaresProvider } from "@/context/context.dashbord.ton.hect";

export const metadata: Metadata = {
  title: "Encanto SO+ | Toneladas por Hectare",
  description: "Gerenciamento das Toneladas por Hectare",
};

const providers = [TonHectaresProvider]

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
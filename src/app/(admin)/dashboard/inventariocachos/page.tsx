// src/app/(admin)/cadastros/cortecoracoes/page.tsx
import { Metadata } from "next";
import GraphPage from "./_gerenciamento";
import { InventProvider } from "@/context/context.dashbord.invent";
import { AreasProvider } from "@/context/context.area";
import { LotesProvider } from "@/context/context.lotes";
import { FitasProvider } from "@/context/context.fitas";

export const metadata: Metadata = {
  title: "Encanto SO+ | Inventário de Cachos",
  description: "Gerenciamento do Inventário de Cachos",
};

const providers = [InventProvider, AreasProvider, LotesProvider, FitasProvider]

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
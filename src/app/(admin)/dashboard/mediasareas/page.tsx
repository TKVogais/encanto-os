// src/app/(admin)/cadastros/cortecoracoes/page.tsx
import { Metadata } from "next";
import GraphPage from "./_gerenciamento";
import { MediasColheitasProvider } from "@/context/context.dashbord.media.colheita";

export const metadata: Metadata = {
  title: "Encanto SO+ | Inventário de Cachos",
  description: "Gerenciamento do Inventário de Cachos",
};

const providers = [MediasColheitasProvider]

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
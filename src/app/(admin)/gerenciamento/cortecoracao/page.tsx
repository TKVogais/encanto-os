// src/app/(admin)/cadastros/cortecoracoes/page.tsx
import { CorteCoracoesProvider } from "@/context/context.corte.coracao";
import { Metadata } from "next";
import GerenciamentoCortes from "./_gerenciamento";
import { AreasProvider } from "@/context/context.area";
import { FitasProvider } from "@/context/context.fitas";
import { MediasAreasProvider } from "@/context/context.mediasareas";

export const metadata: Metadata = {
  title: "Encanto SO+ | Cortes Corações",
  description: "Gerenciamento de corte de corações",
};



const providers = [AreasProvider, FitasProvider, CorteCoracoesProvider, MediasAreasProvider]

const AppProviders = ({ children }: React.PropsWithChildren) => {
  return providers.reduceRight((acc, Provider) => {
    return <Provider>{acc}</Provider>
  }, children)
}

export default function Page() {
  return (
    <AppProviders>
     <GerenciamentoCortes />
    </AppProviders>
  )
}
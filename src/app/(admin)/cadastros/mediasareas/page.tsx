import { Metadata } from "next";
import { AreasProvider } from "@/context/context.area";
import { MediasAreasProvider } from "@/context/context.mediasareas";
import GerenciamentoMediasAreas from "./_gerenciamento.medias.areas";

export const metadata: Metadata = {
  title: "Encanto SO+ | Médias de Áreas",
  description: "Página de gerenciamento das Médias de Áreas",
};

const providers = [AreasProvider, MediasAreasProvider]

const AppProviders = ({ children }: React.PropsWithChildren) => {
  return providers.reduceRight((acc, Provider) => {
    return <Provider>{acc}</Provider>
  }, children)
}

export default function Page() {
  return (
    <AppProviders>
      <GerenciamentoMediasAreas />
    </AppProviders>
  )
}


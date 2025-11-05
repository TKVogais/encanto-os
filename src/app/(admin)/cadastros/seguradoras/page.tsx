import { Metadata } from "next";
import { PersonProvider } from "@/context/context.person";
import { BankProvider } from "@/context/context.banks";
import { SeguradoraProvider } from "@/context/context.seguradoras";
import GerenciamentoSeguradoras from "./_gerenciamento.seguradoras";

export const metadata: Metadata = {
  title: "Encanto SO+ | Seguradoras",
  description: "Página de gerenciamento das Seguradoras",
};

const providers = [SeguradoraProvider, PersonProvider, BankProvider]

const AppProviders = ({ children }: React.PropsWithChildren) => {
  return providers.reduceRight((acc, Provider) => {
    return <Provider>{acc}</Provider>
  }, children)
}

export default function Page() {
  return (
    <AppProviders>
     <GerenciamentoSeguradoras/>
    </AppProviders>
  )
}


import { Metadata } from "next";
import GerenciamentoAreas from "./_gerenciamento.clientes";
import { ClientesProvider } from "@/context/context.clientes";
import { PersonProvider } from "@/context/context.person";
import { BankProvider } from "@/context/context.banks";

export const metadata: Metadata = {
  title: "Encanto SO+ | Áreas",
  description: "Página de gerenciamento das Áreas",
};

const providers = [ClientesProvider, PersonProvider, BankProvider]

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


import { Metadata } from "next";
import GerencimentoLotes from "./_gerenciamento.veiculos";
import { VeiculosProvider } from "@/context/context.veiculos";
import { PersonProvider } from "@/context/context.person";
import { BankProvider } from "@/context/context.banks";

export const metadata: Metadata = {
  title: "Encanto SO+ | Veículos",
  description: "Página de gerenciamento dos Veículos",
};

const providers = [VeiculosProvider, PersonProvider, BankProvider]

const AppProviders = ({ children }: React.PropsWithChildren) => {
  return providers.reduceRight((acc, Provider) => {
    return <Provider>{acc}</Provider>
  }, children)
}

export default function Page() {
  return (
    <AppProviders>
     <GerencimentoLotes/>
    </AppProviders>
  )
}


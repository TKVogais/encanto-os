import { Metadata } from "next";
import { MotoristasProvider } from "@/context/context.motoristas";
import { PersonProvider } from "@/context/context.person";
import { BankProvider } from "@/context/context.banks";
import GerenciamentoMotorista from "./_gerenciamento.motoristas";

export const metadata: Metadata = {
  title: "Encanto SO+ | Motoristas",
  description: "Página de gerenciamento dos Motoristas",
};

const providers = [MotoristasProvider, PersonProvider, BankProvider]

const AppProviders = ({ children }: React.PropsWithChildren) => {
  return providers.reduceRight((acc, Provider) => {
    return <Provider>{acc}</Provider>
  }, children)
}

export default function Page() {
  return (
    <AppProviders>
     <GerenciamentoMotorista/>
    </AppProviders>
  )
}


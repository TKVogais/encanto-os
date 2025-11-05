import { Metadata } from "next";
import { PersonProvider } from "@/context/context.person";
import ManagementPersons from "./_management.person";
import { BankProvider } from "@/context/context.banks";

export const metadata: Metadata = {
  title: "Encanto SO+ | Pessoas",
  description: "Página de gerenciamento das pessoas.",
};

const providers = [PersonProvider, BankProvider]

const AppProviders = ({ children }: React.PropsWithChildren) => {
  return providers.reduceRight((acc, Provider) => {
    return <Provider>{acc}</Provider>
  }, children)
}

export default function Page() {
  return (
    <AppProviders>
      <ManagementPersons/>
    </AppProviders>
  )
}


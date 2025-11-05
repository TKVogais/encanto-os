import { BankProvider } from "@/context/context.banks";
import { Metadata } from "next";
import ManagementBanks from "./_management.banks";

export const metadata: Metadata = {
  title: "Encanto SO+ | Bancos",
  description: "Página de gerencioamento dos bancos.",
};

const providers = [BankProvider]

const AppProviders = ({ children }: React.PropsWithChildren) => {
  return providers.reduceRight((acc, Provider) => {
    return <Provider>{acc}</Provider>
  }, children)
}

export default function Page() {
  return (
    <AppProviders>
      <ManagementBanks/>
    </AppProviders>
  )
}


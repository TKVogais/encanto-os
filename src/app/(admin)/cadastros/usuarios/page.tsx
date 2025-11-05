import { Metadata } from "next";
import { PersonProvider } from "@/context/context.person";
import { BankProvider } from "@/context/context.banks";
import ManagementUsers from "./_management.users";
import { UsuarioProvider } from "@/context/context.users";
import { PermissoesProvider } from "@/context/context.permissoes";

export const metadata: Metadata = {
  title: "Encanto SO+ | Usuários",
  description: "Página de gerenciamento dos usuários.",
};

const providers = [PersonProvider, BankProvider, UsuarioProvider, PermissoesProvider]

const AppProviders = ({ children }: React.PropsWithChildren) => {
  return providers.reduceRight((acc, Provider) => {
    return <Provider>{acc}</Provider>
  }, children)
}

export default function Page() {
  return (
    <AppProviders>
      <ManagementUsers />
    </AppProviders>
  )
}


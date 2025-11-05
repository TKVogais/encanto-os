import { Metadata } from "next";
import { PermissoesProvider } from "@/context/context.permissoes";
import ManagementPermissoes from "./_management.permissoes";

export const metadata: Metadata = {
  title: "Encanto SO+ | Permissões",
  description: "Página de gerencioamento das permissões.",
};

const providers = [PermissoesProvider]

const AppProviders = ({ children }: React.PropsWithChildren) => {
  return providers.reduceRight((acc, Provider) => {
    return <Provider>{acc}</Provider>
  }, children)
}

export default function Page() {
  return (
    <AppProviders>
      <ManagementPermissoes/>
    </AppProviders>
  )
}


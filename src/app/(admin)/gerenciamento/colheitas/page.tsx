import { Metadata } from "next";
import { AreasProvider } from "@/context/context.area";
import { ColheitasProvider } from "@/context/context.colheita";
import GerenciamentoColheitas from "./_gerenciamento.colheitas";

export const metadata: Metadata = {
  title: "Encanto SO+ | Colheitas",
  description: "Página de gerenciamento das Colheitas",
};

const providers = [ColheitasProvider, AreasProvider];

const AppProviders = ({ children }: React.PropsWithChildren) => {
  return providers.reduceRight((acc, Provider) => {
    return <Provider>{acc}</Provider>;
  }, children);
};

export default function Page() {
  return (
    <AppProviders>
      <GerenciamentoColheitas />
    </AppProviders>
  );
}

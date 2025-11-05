import { Metadata } from "next";
import { FitasProvider } from "@/context/context.fitas";
import GerenciamentoFitas from "./_gerenciamento.fitas";

export const metadata: Metadata = {
  title: "Encanto SO+ | Fitas",
  description: "Página de gerenciamento das Fitas",
};

const providers = [FitasProvider];

const AppProviders = ({ children }: React.PropsWithChildren) => {
  return providers.reduceRight((acc, Provider) => {
    return <Provider>{acc}</Provider>;
  }, children);
};

export default function Page() {
  return (
    <AppProviders>
      <GerenciamentoFitas />
    </AppProviders>
  );
}

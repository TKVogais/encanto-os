import SignInForm from "@/components/auth/SignInForm";
import { AuthProvider } from "@/context/context.auth";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Encanto SO+ | Login",
  description: "Página de acesso ao sistema",
};

const providers = [AuthProvider]

const AppProviders = ({ children }: React.PropsWithChildren) => {
  return providers.reduceRight((acc, Provider) => {
    return <Provider>{acc}</Provider>
  }, children)
}

export default function SignIn() {
  return (
    <AppProviders>
      <SignInForm/>
    </AppProviders>
  )
}


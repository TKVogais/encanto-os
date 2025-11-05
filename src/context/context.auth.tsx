'use client'

import { createContext, useContext, useState, ReactNode } from 'react'
import { LibsAuthContext, PropsAuthContext, StatesAuthContext, UsuarioAuth } from '@/types/types.auth'
import { setupAuthContext } from '@/setups/setup.states.auth'
import { delay } from '@/lib/delay'
import Cookies from 'js-cookie'
import { useRouter } from 'next/navigation'
import api from '@/lib/api'

const Context = createContext<PropsAuthContext | undefined>(undefined)

export const AuthProvider = ({ children }: { children: ReactNode }) => {


   const [states, setStates] = useState<StatesAuthContext>(setupAuthContext)

   const libs: LibsAuthContext = {
      updateState: <K extends keyof StatesAuthContext>(key: K, value: StatesAuthContext[K]) => {
         setStates(prev => ({ ...prev, [key]: value }))
      },

      updateStates: (values: Partial<StatesAuthContext>) => {
         setStates(prev => ({ ...prev, ...values }))
      },
      async login(user: string, password: string) {
         libs.updateState("load", true)

         try {
            await delay(1000)

            // Chamada ao back-end para login
            const { data } = await api.post("/auths/login", { usuario: user, senha: password })

            const { message, token, usuario, permissoes, status } = data
            libs.updateState("permissoes", permissoes)

            console.log(usuario)

            libs.updateStates({
               message,
               status,
               load: false
            })


            if (status === 200) {
               // 🔹 Salva token em cookie normal
               Cookies.set("authToken", token, { expires: 1 }) // expira em 1 dia


               // 🔹 Salva token também no localStorage (opcional)
               localStorage.setItem("authToken", token)
               localStorage.setItem("usuarioAuth", JSON.stringify(usuario))
               // 🔹 Limpa campos de login
               libs.updateStates({ user: "", password: "" })

               // 🔹 Redireciona para /home
               router.push("/home")
            }

            // Limpa mensagens após 1.3s
            await delay(1300)
            libs.updateStates({ message: "", status: 0 })

         } catch {
            libs.updateStates({
               message: "Falha ao realizar o login!",
               status: 500
            })
         } finally {
            libs.updateState("load", false)
         }
      },
      statusForVariant: (status: number): "success" | "warning" | "error" | "info" => {
         switch (status) {
            case 200:
               return "success"
            case 400:
               return "warning"
            case 500:
               return "error"
            default:
               return "info" // valor padrão do tipo esperado
         }
      },
      logout: async () => {

         console.log("executei")
         try {
            const response = await api.post("/auths/logout", {})
            console.log(response)
         } catch (err) {
            console.error("Erro ao chamar logout:", err)
         }

         // Limpar client-side
         localStorage.clear()
         sessionStorage.clear()
         // Redirecionar
         router.push("/signin")
      },

      loadDataUser: async () => {
         try {
            const res = await api.get('/auths/autenticate')
            if (!res.data.isAuthenticaded) {
               router.push("/signin")
            }
            // Atualiza permissões no estado
            libs.updateState("permissoes", res.data.permissoes)
         } catch {
            
         }
      },
      loadUserAuth: async function (): Promise<void> {
         const cached = localStorage.getItem("usuarioAuth")
         const usuarioAuth: UsuarioAuth = cached ? JSON.parse(cached) : {}
         libs.updateState("usuario", usuarioAuth)
      }
   }

   const router = useRouter()

   return (
      <Context.Provider value={{ states, libs }}>
         {children}
      </Context.Provider>
   )
}

export const useAuth = () => {
   const context = useContext(Context)
   if (!context) {
      throw new Error('useAuth deve ser usado dentro de AuthProvider')
   }
   return context
}

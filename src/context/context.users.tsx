'use client'

import { createContext, useContext, useState, ReactNode } from 'react'
import { delay } from '@/lib/delay'
import { LibsUsuariosContext, PropsUsuariosContext, StatesUsuariosContext, Usuario } from '@/types/types.users'
import { setupStatesUsuarios } from '@/setups/setup.states.usuarios'
import { createUpdateUsuarios, findAllUsuarios, updatePermissoes } from '@/service/usuarios.service'
import { Permissao } from '@/types/types.permissoes'

const Context = createContext<PropsUsuariosContext | undefined>(undefined)

export const UsuarioProvider = ({ children }: { children: ReactNode }) => {

   const [states, setStates] = useState<StatesUsuariosContext>(setupStatesUsuarios)

   const libs: LibsUsuariosContext = {
      updateState: <K extends keyof StatesUsuariosContext>(key: K, value: StatesUsuariosContext[K]) => {
         setStates(prev => ({ ...prev, [key]: value }))
      },

      updateStates: (values: Partial<StatesUsuariosContext>) => {
         setStates(prev => ({ ...prev, ...values }))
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
      updateUsuario: function <K extends keyof Usuario>(key: K, value: Usuario[K]): void {
         setStates(prev => ({
            ...prev,
            usuario: {
               ...prev.usuario,
               [key]: value
            }
         }))
      },
      createUpdateUsuario: async (mode: "create" | "update") => {
         console.log("BREAKPOINT 1")
         libs.updateState("load", true)
         try {
            console.log("BREAKPOINT 2")
            await delay()
            const response = await createUpdateUsuarios({ mode, usuario: states.usuario })
            console.log("BREAKPOINT 3")
            libs.updateStates({
               message: response.message,
               status: response.status,
               load: false
            })
            console.log("BREAKPOINT 4")
            await delay(1500)
            if (response.status === 200 && response.usuario) {
               console.log("BREAKPOINT 5")
               const usuarioSaved = {
                  ...response.usuario,
                  pessoa: states.usuario.pessoa,
                  permissoes: mode == "update" ? states.usuario.permissoes : []
               }
               console.log("BREAKPOINT 6")
               const cached = localStorage.getItem("usuarios")
               const usuarios: Usuario[] = cached ? JSON.parse(cached) : []
               console.log("BREAKPOINT 7")
               if (mode === "create") {
                  // ➕ Criação: adiciona o novo banco ao array
                  usuarios.push(usuarioSaved)
               } else if (mode === "update") {

                  console.log("BREAKPOINT 8")
                  console.log("OLHA AQUI")
                  console.log(usuarioSaved)
                  const idx = usuarios.findIndex(b => b.idusuario === usuarioSaved.idusuario)
                  if (idx !== -1) {
                     usuarios[idx] = usuarioSaved
                  } else {
                     // caso não encontre, opcionalmente adiciona
                     usuarios.push(usuarioSaved)
                  }
               }
               console.log("BREAKPOINT 9")
               // Salva e atualiza estado
               localStorage.setItem("usuarios", JSON.stringify(usuarios))

               libs.updateStates({
                  usuarios: usuarios,
                  isOpen: false
               })
            }
            console.log("BREAKPOINT 10")
            libs.updateState("message", "")
         } catch {
            libs.updateStates({
               status: 500,
               message: "Falha ao cadastrar o usuário!"
            })
            await delay(2000)
            libs.updateState("message", "")
         } finally {
         }
      },
      validarUsuario: function (): boolean {
         const { usuario } = states
         if (usuario.usuario?.trim() === "" ||
            usuario.senha?.trim().length === 0 ||
            usuario.pessoa?.name?.trim() === "" ||
            usuario.tipousuario?.trim() === "" ||
            usuario.status?.trim() === "") return false
         return true
      },
      compararUsuarios: function (): boolean {
         const { usuario, usuarioSelecionado } = states

         const mesmaSenha = (usuario.senha === usuarioSelecionado.senha)

         // Se a senha for diferente, só conta como "válida" se tiver mais de 8 caracteres
         const senhaValida = mesmaSenha || !(usuario.senha !== undefined && usuario.senha.length > 8)

         // Verifica se todos os outros campos são iguais
         const iguais = usuario.usuario === usuarioSelecionado.usuario &&
            usuario.tipousuario === usuarioSelecionado.tipousuario &&
            usuario.status === usuarioSelecionado.status &&
            usuario.pessoa.name === usuarioSelecionado.pessoa.name &&
            senhaValida // inclui a regra da senha



         // Retorna true se houver pelo menos uma diferença
         return !iguais
      },
      openModal: function (): void {
         libs.updateState("isOpen", true)
      },
      closeModal: function (): void {
         libs.updateState("isOpen", false)
      },
      loadUsuarios: async (force: boolean) => {
         try {
            libs.updateState("load", true)
            const cached = localStorage.getItem("usuarios")
            console.log(cached)
            if (cached && cached.length > 0 && !force) {
               console.log("Usando dados da cache")
               const usuariosLocal = JSON.parse(cached)
               libs.updateState("usuarios", usuariosLocal)
               return
            }
            await delay(1000)
            console.log("Usando dados da API")
            const usuariosApi = await findAllUsuarios()
            console.log(usuariosApi)
            libs.updateState("usuarios", usuariosApi)
            // 3️⃣ Salva no localStorage
            localStorage.setItem("usuarios", JSON.stringify(usuariosApi))

         } catch (error) {
            console.log(error)
            console.error("Erro ao carregar os usuários:", error)
            libs.updateStates({
               message: "Erro ao carregar os usuários",
               status: 500
            })
         } finally {
            libs.updateState("load", false)
         }
      },
      compararPermissoes: function (): boolean {
         const { usuario, usuarioSelecionado } = states

         if (usuario.permissoes.length !== usuarioSelecionado.permissoes.length) return true

         // Ordena para evitar diferença de ordem
         const ordenar = (arr: Permissao[]) => [...arr].sort((a, b) => a.idpermissao - b.idpermissao)

         const aOrdenado = ordenar(usuario.permissoes)
         const bOrdenado = ordenar(usuarioSelecionado.permissoes)

         // Compara elemento a elemento
         for (let i = 0; i < aOrdenado.length; i++) {
            const a = aOrdenado[i]
            const b = bOrdenado[i]

            if (a.idpermissao !== b.idpermissao ||
               a.permissao !== b.permissao ||
               a.descricao !== b.descricao) {
               return true // alteração encontrada
            }
         }

         return false // tudo igual
      },
      updatePermissoes: async function (): Promise<void> {

         libs.updateState("load", true)
         try {
            await delay(2000)
            const response = await updatePermissoes(states.usuario.permissoes, states.usuario.idusuario)
            libs.updateStates({
               message: response.message,
               status: response.status,
               load: false
            })
            if (response.status === 200) {
               libs.updateStates({
                  usuarioSelecionado: states.usuario
               })
               const cached = localStorage.getItem("usuarios")
               const usuarios: Usuario[] = cached ? JSON.parse(cached) : []

               const idx = usuarios.findIndex(b => b.idusuario === states.usuario.idusuario)
               if (idx !== -1) {
                  usuarios[idx] = states.usuario
               } else {
                  // caso não encontre, opcionalmente adiciona
                  usuarios.push(states.usuario)
               }
               localStorage.setItem("usuarios", JSON.stringify(usuarios))

               libs.updateStates({
                  usuarios: usuarios,
                  isOpen: false
               })
            }
            await delay(1500)
            libs.updateStates({
               message: "",
            })
         } catch {

         }
      }
   }

   return (
      <Context.Provider value={{ states, libs }}>
         {children}
      </Context.Provider>
   )
}

export const useUsuarios = () => {
   const context = useContext(Context)
   if (!context) {
      throw new Error('useUsuarios deve ser usado dentro de UsuarioProvider')
   }
   return context
}

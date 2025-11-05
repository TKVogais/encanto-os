'use client'
import Button from "@/components/ui/button/Button";
import { FaCheck, FaPlus } from "react-icons/fa";
import { ModalCreateUpdateUsers } from "./_create.update.users";
import TableUsuarios from "./_table.users";
import { FaArrowLeftLong } from "react-icons/fa6";
import { useUsuarios } from "@/context/context.users";
import UserProfileWithPermissions from "./_permissoes.usuario";
import { setupUsuario } from "@/setups/setup.states.usuarios";
import Alert from "@/components/ui/alert/Alert";
import { useAuth } from "@/context/context.auth";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Permissao } from "@/types/types.auth";
import { Loader } from "@/components/ui/loader";
import { Tooltip } from "@/components/ui/tooltip";
import { HiArrowPath } from "react-icons/hi2";

export default function ManagementUsers() {

   const { states, libs } = useUsuarios()
   const { states: statesAuth } = useAuth()
   const router = useRouter()

   
   const createUser = () => {
      libs.updateState("mode", "create")
      libs.openModal()
   }

   const [loading, setLoading] = useState(true);

   useEffect(() => {
      const REQUIRED_PERM = ["admin", "ADMIN"]

      const userPermissions = statesAuth.permissoes || [];
      const hasPermission = REQUIRED_PERM.some(req =>
         userPermissions.some((p: Permissao) => p.permissao === req)
      );

      if (!hasPermission) {
         router.replace("/home");
      } else {
         setLoading(false); // libera renderização
      }
      
   }, [ router]);

   if (loading) {
      return <div>Carregando...</div>; // ou um spinner
   }


   const returnMenu = () => {
      libs.updateStates({
         mode: "create",
         usuarioSelecionado: setupUsuario,
         usuario: setupUsuario
      })
   }

   const classNameLoaderButton = `w-10 h-10 rounded-full ${states.load ? "bg-transparent hover:bg-transparent" : "bg-brand-500 hover:bg-brand-600 "}border border-blue-300 flex items-center justify-center transition`


   return (
      <div className="min-h-[565px] rounded-xl border border-gray-200 bg-white p-2 dark:border-gray-800 dark:bg-white/[0.03]">
         <div className="flex flex-col h-full">
            {/* Linha superior: Cabeçalho + Botões */}
            <div className="flex h-1/2 border-b border-gray-200 dark:border-gray-800">

               {/* Cabeçalho - 50% da largura */}
               <div className="flex flex-1 items-center justify-start gap-3 p-3 border-gray-200 dark:border-gray-800">
                  <h1 className="text-xl font-semibold">
                     {states.mode !== "permissoes" ? "Cadastro de Usuários" : "Permissões do Usuário"}
                  </h1>

                  {states.mode !== "permissoes" && (
                     <div className={classNameLoaderButton}>
                        <Tooltip content={states.load ? "Carregando..." : "Atualizar"} position="top">
                           {states.load ? (
                              <Loader sizeClassName={""} />
                           ) : (
                              <Button
                                 startIcon={<HiArrowPath color="#fff" size={22} fontWeight={"bold"} />}
                                 className="w-full h-full flex items-center justify-center bg-transparent hover:bg-transparent text-white"
                                 onClick={async () => { await libs.loadUsuarios(true) }}
                              >
                                 {``}
                              </Button>
                           )}
                        </Tooltip>
                     </div>
                  )}
               </div>

               {/* Botões alinhados à direita - 50% da largura */}
               <div className="flex flex-1 items-center justify-end gap-2 pr-1 pb-2">
                  {/* Alert */}
                  {states.message && (
                     <Alert
                        variant="success"
                        title={states.message}
                        message=""
                        showLink={false}
                        linkHref="/"
                        linkText="Learn more"
                     />
                  )}

                  {/* Botão Salvar Alterações ou Loader */}
                  {libs.compararPermissoes() && (
                     <>
                        {!states.load ? (
                           <Button
                              startIcon={<FaCheck size={14} className="text-white" />}
                              variant="green"
                              onClick={async () => { await libs.updatePermissoes() }}
                           >
                              Salvar Alterações
                           </Button>
                        ) : (
                           <Loader sizeClassName={""} />
                        )}
                     </>
                  )}

                  {/* Botão lateral (Novo Usuário ou Voltar) */}
                  {states.mode !== "permissoes" ? (
                     <Button startIcon={<FaPlus />} onClick={createUser}>
                        Novo Usuário
                     </Button>
                  ) : (
                     <Button startIcon={<FaArrowLeftLong />} onClick={returnMenu}>
                        Voltar
                     </Button>
                  )}
               </div>
            </div>

            {/* Área da tabela - 50% da altura */}
            <div className="flex-1 p-4 overflow-auto h-full">
               {states.mode !== "permissoes" ? (
                  <TableUsuarios  />
               ) : (
                  <UserProfileWithPermissions />
               )}
               <ModalCreateUpdateUsers/>
            </div>
         </div>
      </div>

   );

}

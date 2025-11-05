import React, { useEffect } from "react";
import {
   Table,
   TableBody,
   TableCell,
   TableHeader,
   TableRow,
} from "../../../../components/ui/table";

import Image from "next/image";
import Button from "@/components/ui/button/Button";
import { FaPen } from "react-icons/fa";
import { FaThList } from "react-icons/fa";
import { delay } from "@/lib/delay";
import { useUsuarios } from "@/context/context.users";
import { Usuario } from "@/types/types.users";
import Badge from "@/components/ui/badge/Badge";

export default function TableUsuarios() {
   const { libs, states } = useUsuarios();



   useEffect(() => {
      const loadUsuarios = async () => {
         await libs.loadUsuarios(false)
      }
      loadUsuarios()
      

   }, [])

   const selectUsuario = async (idusuario: number) => {
      libs.updateState("mode", "update");
      const usuarioSelecionado = states.usuarios.find(
         (usuario: Usuario) => usuario.idusuario === idusuario
      );
      if (usuarioSelecionado)
         libs.updateStates({
            usuario: usuarioSelecionado,
            usuarioSelecionado,
         });
      await delay(10);
   };

   const updateUsuario = async (idusuario: number) => {
      await selectUsuario(idusuario);
      libs.openModal();
   };

   const updatePermissoes = async (idusuario: number) => {
      await selectUsuario(idusuario);
      libs.updateState("mode", "permissoes");
   };

   return (
      <div className="w-full h-full overflow-auto">
         <div className="w-full h-auto min-w-full max-h-[520px] overflow-auto">
            <Table className="w-full table-auto border-collapse">
               {/* Table Header fixo */}
               <TableHeader className="sticky top-0 bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-white/[0.05] z-10">
                  <TableRow>
                     <TableCell
                        isHeader
                        className="w-[5%] px-4 py-3 text-base text-gray-500 text-center dark:text-gray-400"
                     >
                        ID
                     </TableCell>
                     <TableCell
                        isHeader
                        className="w-[20%] px-4 py-3 text-base text-gray-500 text-center dark:text-gray-400"
                     >
                        Usuário
                     </TableCell>
                     <TableCell
                        isHeader
                        className="w-[15%] px-4 py-3 text-base text-gray-500 text-center dark:text-gray-400"
                     >
                        Tipo de Usuário
                     </TableCell>
                     <TableCell
                        isHeader
                        className="w-[15%] px-4 py-3 text-base text-gray-500 text-center dark:text-gray-400"
                     >
                        Status
                     </TableCell>
                     <TableCell
                        isHeader
                        className="w-[20%] px-4 py-3 text-base text-gray-500 text-center dark:text-gray-400"
                     >
                        Ações
                     </TableCell>
                  </TableRow>
               </TableHeader>

               {/* Table Body */}
               <TableBody className="divide-y divide-gray-100 dark:divide-white/[0.05]">
                  {states.load ? (
                     <TableRow>
                        <td colSpan={6} className="px-4 py-6 text-center text-gray-500 dark:text-gray-400">
                           Carregando usuários...
                        </td>
                     </TableRow>
                  ) : states.usuarios.length === 0 ? (
                     <TableRow>
                        <td colSpan={6} className="px-4 py-6 text-center text-gray-500 dark:text-gray-400">
                           Nenhum usuário encontrado
                        </td>
                     </TableRow>

                  ) : (
                     states.usuarios.map((usuario: Usuario) => (
                        <TableRow key={usuario.idusuario}>
                           <TableCell className="w-[5%] px-4 py-3 text-center text-500 text-theme-sm dark:text-gray-400">
                              {usuario.idusuario}
                           </TableCell>
                           <TableCell className="w-[20%] px-4 py-3 text-center">
                              <div className="flex items-center justify-left gap-3 ml-24">
                                 <div className="w-10 h-10 flex-shrink-0 overflow-hidden rounded-full">
                                    <Image
                                       width={50}
                                       height={50}
                                       src={usuario.pessoa.urlimage || ""}
                                       alt={usuario.usuario}
                                    />
                                 </div>
                                 <div className="min-w-0">
                                    <span className="block text-base font-medium text-gray-800 dark:text-white/90 truncate">
                                       {usuario.usuario}
                                    </span>
                                 </div>
                              </div>
                           </TableCell>
                           <TableCell className="w-[15%] px-4 py-3 text-center text-500 text-theme-sm dark:text-gray-400">
                              {usuario.tipousuario}
                           </TableCell>
                           <TableCell className="w-[15%] px-4 py-3 text-center text-500 text-theme-sm dark:text-gray-400">
                              <Badge color={usuario.status === "Ativo" ? "success" : "error"}>
                                 {usuario.status === "Ativo" ? "ATIVO" : "DESATIVADO"}
                              </Badge>
                           </TableCell>
                           <TableCell className="w-[20%] px-4 py-3 text-center text-500 text-theme-sm dark:text-gray-400">
                              <div className="flex items-center justify-center gap-3">
                                 <Button
                                    variant="orange"
                                    startIcon={<FaThList />}
                                    onClick={() => updatePermissoes(usuario.idusuario)}
                                 >
                                    Permissões
                                 </Button>
                                 <Button
                                    startIcon={<FaPen />}
                                    onClick={() => updateUsuario(usuario.idusuario)}
                                 >
                                    Editar
                                 </Button>
                              </div>
                           </TableCell>
                        </TableRow>
                     ))
                  )}
               </TableBody>
            </Table>
         </div>
      </div>
   );
}

import React, { useEffect } from "react";
import {
   Table,
   TableBody,
   TableCell,
   TableHeader,
   TableRow,
} from "../../../../components/ui/table";

import Button from "@/components/ui/button/Button";
import { FaPen } from "react-icons/fa";
import { delay } from "@/lib/delay";
import { usePermissoes } from "@/context/context.permissoes";
import { Permissao } from "@/types/types.permissoes";

export default function TablePermissoes() {

   const { libs, states } = usePermissoes()

  useEffect(() => {
      const loadPermissoes = async () => {
      await libs.loadPermissoes(false)
   }
      loadPermissoes()
      

   }, [])

   const selectUpdatePermissao = async (idpermissao: number) => {
      libs.updateState("mode", "update")
      const permissaoSelecionada = states.permissoes.find((permissao: Permissao) => permissao.idpermissao === idpermissao)
      if (permissaoSelecionada)
         libs.updateStates({
            permissao: permissaoSelecionada,
            permissaoSelecionada
         })
      await delay(10)
      libs.openModal()
   }

   return (
      <div className="w-full h-full overflow-auto">
         {/* Wrapper da tabela com altura máxima */}
         <div className="w-full h-auto min-w-full max-h-[520px] overflow-auto">
            <Table className="w-full table-auto border-collapse">
               {/* Table Header fixo */}
               <TableHeader className="sticky top-0 bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-white/[0.05] z-10">
                  <TableRow>
                     <TableCell
                        isHeader
                        className="px-4 py-3 text-base text-gray-500 text-center dark:text-gray-400 w-[5%]"
                     >
                        ID
                     </TableCell>
                     <TableCell
                        isHeader
                        className="px-4 py-3 text-base text-gray-500 text-center dark:text-gray-400 w-[35%]"
                     >
                        Permissão
                     </TableCell>
                     <TableCell
                        isHeader
                        className="px-4 py-3 text-base text-gray-500 text-center dark:text-gray-400 w-[15%]"
                     >
                        Descrção
                     </TableCell>
                     <TableCell
                        isHeader
                        className="px-4 py-3 text-base text-gray-500 text-center dark:text-gray-400 w-[20%]"
                     >
                        Ações
                     </TableCell>
                  </TableRow>
               </TableHeader>

               {/* Table Body */}
               <TableBody className="divide-y divide-gray-100 dark:divide-white/[0.05]">
                  {states.load ? (
                     // 🔄 Exibe loading enquanto busca os dados
                     <TableRow>
                        <td colSpan={4} className="px-4 py-6 text-center text-gray-500 dark:text-gray-400">
                           Carregando permissões...
                        </td>
                     </TableRow>
                  ) : !states.permissoes || states.permissoes.length === 0 ? (
                     // ⚠️ Exibe mensagem quando não há permissões
                     <TableRow>
                        <td colSpan={4} className="px-4 py-6 text-xl text-center text-gray-500 dark:text-gray-400">
                           Nenhuma permissão encontrada.
                        </td>
                     </TableRow>
                  ) : (
                     // ✅ Lista as permissões normalmente, ignorando nulos
                     states.permissoes
                        .filter((p) => p != null)
                        .map((permissao: Permissao) => (
                           <TableRow key={permissao.idpermissao}>
                              <TableCell className="px-4 py-3 text-center text-500 text-theme-sm dark:text-gray-400">
                                 {permissao.idpermissao}
                              </TableCell>

                              <TableCell className="px-4 py-3 text-center text-500 text-theme-sm dark:text-gray-400">
                                 {permissao.permissao ?? "-"}
                              </TableCell>

                              <TableCell className="px-4 py-3 text-center text-500 text-theme-sm dark:text-gray-400">
                                 {permissao.descricao ?? "-"}
                              </TableCell>

                              <TableCell className="px-4 py-3 text-center text-500 text-theme-sm dark:text-gray-400">
                                 <Button
                                    startIcon={<FaPen />}
                                    onClick={() => { selectUpdatePermissao(permissao.idpermissao) }}
                                 >
                                    Editar
                                 </Button>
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


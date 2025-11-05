import React, { useEffect } from "react";
import {
   Table,
   TableBody,
   TableCell,
   TableHeader,
   TableRow,
} from "../../../../components/ui/table";

import Button from "@/components/ui/button/Button";
import { FaPen } from "react-icons/fa";;
import { delay } from "@/lib/delay";
import { useLotes } from "@/context/context.lotes";
import { Lote } from "@/types/types.lotes";

export default function TabelaLotes() {

   const { libs, states } = useLotes()

   useEffect(() => {
      const loadLotes = async () => {
         await libs.loadLotes(false)
      }
      loadLotes()
   }, [])

   const editarLote = async (idlote: number) => {
      libs.updateState("mode", "update")
      const loteSelecionado = states.lotes.find((lote: Lote) => lote.idlote === idlote)
      if (loteSelecionado)
         libs.updateStates({
            lote: loteSelecionado,
            loteSelecionado
         })
      await delay(10)
      libs.openModal()
   }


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
                        Lote
                     </TableCell>

                     <TableCell
                        isHeader
                        className="w-[15%] px-4 py-3 text-base text-gray-500 text-center dark:text-gray-400"
                     >
                        Descrição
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
                     // 🔄 Exibe um loading enquanto busca os dados
                     <TableRow>
                        <td
                           colSpan={4}
                           className="px-4 py-6 text-center text-gray-500 dark:text-gray-400"
                        >
                           Carregando lotes...
                        </td>
                     </TableRow>
                  ) : states.lotes.length === 0 ? (
                     // ⚠️ Exibe mensagem quando não há dados
                     <TableRow>
                        <td
                           colSpan={4}
                           className="px-4 py-6 text-xl text-center text-gray-500 dark:text-gray-400"
                        >
                           Nenhum lote foi encontrado.
                        </td>
                     </TableRow>
                  ) : (
                     // ✅ Lista os lotes normalmente
                     states.lotes.map((lote: Lote) => (
                        <TableRow key={lote.idlote}>
                           <TableCell className="w-[5%] px-4 py-3 text-center text-500 text-theme-sm dark:text-gray-400">
                              {lote.idlote}
                           </TableCell>

                           <TableCell className="w-[15%] px-4 py-3 text-center text-500 text-theme-sm dark:text-gray-400">
                              {lote.lote}
                           </TableCell>

                           <TableCell className="w-[15%] px-4 py-3 text-center text-500 text-theme-sm dark:text-gray-400">
                              {lote.descricao}
                           </TableCell>

                           <TableCell className="w-[20%] px-4 py-3 text-center text-500 text-theme-sm dark:text-gray-400">
                              <div className="flex items-center justify-center gap-3">
                                 <Button
                                    startIcon={<FaPen />}
                                    onClick={() => editarLote(lote.idlote)}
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


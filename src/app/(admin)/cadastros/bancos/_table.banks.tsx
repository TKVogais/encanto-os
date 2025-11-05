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
import { Bank } from "@/types/types.bank";
import { useBank } from "@/context/context.banks";
import { delay } from "@/lib/delay";


export default function TableBanks() {
   const { libs, states } = useBank()

   useEffect(() => {
      const loadBancos = async () => {
         await libs.loadBancos(false)
      }
      loadBancos()
   }, [])


   const selectUpdateBank = async (idbank: number) => {
      libs.updateState("mode", "update")
      const selectedBank = states.banks.find((task: Bank) => task.idbanco === idbank)
      if (selectedBank)
         libs.updateStates({
            bank: selectedBank,
            selectedBank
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
                        Banco
                     </TableCell>
                     <TableCell
                        isHeader
                        className="px-4 py-3 text-base text-gray-500 text-center dark:text-gray-400 w-[15%]"
                     >
                        Código
                     </TableCell>
                     <TableCell
                        isHeader
                        className="px-4 py-3 text-base text-gray-500 text-center dark:text-gray-400 w-[25%]"
                     >
                        CNPJ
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
               {/* Table Body */}
               <TableBody className="divide-y divide-gray-100 dark:divide-white/[0.05]">
                  {states.load ? (
                     // 🔄 Exibe um loading enquanto busca os dados
                     <TableRow>
                        <td colSpan={5} className="px-4 py-6 text-center text-xl text-gray-500 dark:text-gray-400">
                           Carregando bancos...
                        </td>
                     </TableRow>
                  ) : states.banks.length === 0 ? (
                     // ⚠️ Exibe mensagem quando não há dados
                     <TableRow>
                        <td colSpan={5} className="px-4 py-6 text-xl text-center text-gray-500 dark:text-gray-400">
                           Nenhum banco foi encontrado.
                        </td>
                     </TableRow>
                  ) : (
                     // ✅ Lista os bancos normalmente
                     states.banks.map((bank: Bank) => (
                        <TableRow key={`${bank.banco}${bank.idbanco}`}>
                           <TableCell className="px-4 py-3 text-center text-500 text-theme-sm dark:text-gray-400">
                              {bank.idbanco}
                           </TableCell>
                           <TableCell className="px-4 py-3 text-center">
                              <div className="flex items-center justify-left gap-3 ml-24">
                                 {/* Imagem sempre alinhada */}
                                 <div className="w-10 h-10 flex-shrink-0 overflow-hidden rounded-full">
                                    <Image
                                       width={50}
                                       height={50}
                                       src={bank.urlimage ?? ""}
                                       alt={bank.banco || "Logo do banco"}
                                    />
                                 </div>

                                 {/* Nome com largura flexível */}
                                 <div className="min-w-0">
                                    <span className="block text-base font-medium text-gray-800 dark:text-white/90 truncate">
                                       {bank.banco}
                                    </span>
                                 </div>
                              </div>
                           </TableCell>

                           <TableCell className="px-4 py-3 text-center text-500 text-theme-sm dark:text-gray-400">
                              {bank.codigo}
                           </TableCell>
                           <TableCell className="px-4 py-3 text-center text-500 text-theme-sm dark:text-gray-400">
                              {bank.cnpj}
                           </TableCell>
                           <TableCell className="px-4 py-3 text-center text-500 text-theme-sm dark:text-gray-400">
                              <Button
                                 startIcon={<FaPen />}
                                 onClick={() => { selectUpdateBank(bank.idbanco) }}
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


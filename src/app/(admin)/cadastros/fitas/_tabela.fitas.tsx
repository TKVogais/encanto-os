'use client'

import React, { useEffect } from "react"
import {
   Table,
   TableBody,
   TableCell,
   TableHeader,
   TableRow,
} from "../../../../components/ui/table"

import Button from "@/components/ui/button/Button"
import { FaPen } from "react-icons/fa"
import { delay } from "@/lib/delay"
import { useFitas } from "@/context/context.fitas"
import { Fita } from "@/types/types.fitas"

export default function TabelaFitas() {
   const { libs, states } = useFitas()


   useEffect(() => {
      const loadFitas = async () => {
         await libs.loadFitas(false)
      }
      loadFitas()
      

   }, [])

   const editarFita = async (idfita: number) => {
      libs.updateState("mode", "update")
      const fitaSelecionada = states.fitas.find((fita: Fita) => fita.idfita === idfita)
      if (fitaSelecionada) {
         libs.updateStates({
            fita: fitaSelecionada,
            fitaSelecionada
         })
      }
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
                        className="w-[10%] px-4 py-3 text-base text-gray-500 text-center dark:text-gray-400"
                     >
                        Fita
                     </TableCell>
                     <TableCell
                        isHeader
                        className="w-[10%] px-4 py-3 text-base text-gray-500 text-center dark:text-gray-400"
                     >
                        Hex
                     </TableCell>
                     <TableCell
                        isHeader
                        className="w-[15%] px-4 py-3 text-base text-gray-500 text-center dark:text-gray-400"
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
                           colSpan={7}
                           className="px-4 py-6 text-center text-gray-500 text-xl dark:text-gray-400"
                        >
                           Carregando as fitas...
                        </td>
                     </TableRow>
                  ) : states.fitas.length === 0 ? (
                     // ⚠️ Exibe mensagem quando não há dados
                     <TableRow>
                        <td
                           colSpan={4}
                           className="px-4 py-6 text-xl text-center text-gray-500 dark:text-gray-400"
                        >
                           Nenhuma fita foi encontrada.
                        </td>
                     </TableRow>
                  ) : (
                     states.fitas.map((fita: Fita) => (
                        <TableRow key={fita.idfita}>
                           <TableCell className="w-[5%] px-4 py-3 text-center text-theme-sm dark:text-gray-400">
                              {fita.idfita}
                           </TableCell>
                           <TableCell className="w-[10%] px-4 py-3 text-center text-theme-sm dark:text-gray-400">
                              <div className="flex items-center justify-left gap-3 ml-24">
                                 <div
                                    className="w-10 h-10 flex-shrink-0 rounded-full shadow-sm border"
                                    style={{
                                       backgroundColor: fita.hex,
                                       borderColor: darkenColor(fita.hex, 10),
                                    }}
                                 />
                                 <div className="min-w-0">
                                    <span className="block text-base font-medium text-gray-800 dark:text-white/90 truncate">
                                       {fita.fita}
                                    </span>
                                 </div>
                              </div>

                           </TableCell>
                           <TableCell className="w-[10%] px-4 py-3 text-center text-theme-sm dark:text-gray-400">
                              {fita.hex}
                           </TableCell>
                           <TableCell className="w-[15%] px-4 py-3 text-center text-theme-sm dark:text-gray-400">
                              <div className="flex items-center justify-center gap-3">
                                 <Button
                                    startIcon={<FaPen />}
                                    onClick={() => editarFita(fita.idfita)}
                                 >
                                    Editar
                                 </Button>
                              </div>
                           </TableCell>
                        </TableRow>
                     ))
                  )
                  }

               </TableBody>
            </Table>
         </div>
      </div>
   )
}
export function darkenColor(hex: string, percent: number): string {
   if (!hex) return "#000";
   hex = hex.replace("#", "");

   // Converte HEX para RGB
   const num = parseInt(hex, 16);
   let r = (num >> 16) - ((num >> 16) * percent) / 100;
   let g = ((num >> 8) & 0x00ff) - (((num >> 8) & 0x00ff) * percent) / 100;
   let b = (num & 0x0000ff) - ((num & 0x0000ff) * percent) / 100;

   r = Math.max(0, Math.min(255, r));
   g = Math.max(0, Math.min(255, g));
   b = Math.max(0, Math.min(255, b));

   return `rgb(${r}, ${g}, ${b})`;
}
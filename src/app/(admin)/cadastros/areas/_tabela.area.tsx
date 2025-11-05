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
import { useAreas } from "@/context/context.area"
import { Area } from "@/types/types.areas"

export default function TabelaAreas() {
   const { libs, states } = useAreas()
   useEffect(() => {
      const loadAreas = async () => {
         await libs.loadAreas(false)
      }
      loadAreas()
      
   }, [])

   const editarArea = async (idarea: number) => {
      libs.updateState("mode", "update")
      const areaSelecionada = states.areas.find((area: Area) => area.idarea === idarea)
      if (areaSelecionada) {
         libs.updateStates({
            area: areaSelecionada,
            areaSelecionada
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
                        className="w-[15%] px-4 py-3 text-base text-gray-500 text-center dark:text-gray-400"
                     >
                        Área
                     </TableCell>
                     <TableCell
                        isHeader
                        className="w-[15%] px-4 py-3 text-base text-gray-500 text-center dark:text-gray-400"
                     >
                        Lote
                     </TableCell>
                     <TableCell
                        isHeader
                        className="w-[10%] px-4 py-3 text-base text-gray-500 text-center dark:text-gray-400"
                     >
                        Hectares
                     </TableCell>
                     <TableCell
                        isHeader
                        className="w-[10%] px-4 py-3 text-base text-gray-500 text-center dark:text-gray-400"
                     >
                        Hect. Plantado
                     </TableCell>
                     <TableCell
                        isHeader
                        className="w-[10%] px-4 py-3 text-base text-gray-500 text-center dark:text-gray-400"
                     >
                        Plantas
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
                           colSpan={7}
                           className="px-4 py-6 text-center text-gray-500 text-xl dark:text-gray-400"
                        >
                           Carregando áreas...
                        </td>
                     </TableRow>
                  ) : states.areas.length === 0 ? (
                     // ⚠️ Exibe mensagem quando não há dados
                     <TableRow>
                        <td
                           colSpan={7}
                           className="px-4 py-6 text-xl text-center text-gray-500 dark:text-gray-400"
                        >
                           Nenhuma área foi encontrada.
                        </td>
                     </TableRow>
                  ) : (
                     states.areas.map((area: Area) => (
                        <TableRow key={area.idarea}>
                           <TableCell className="w-[5%] px-4 py-3 text-center text-theme-sm dark:text-gray-400">
                              {area.idarea}
                           </TableCell>
                           <TableCell className="w-[15%] px-4 py-3 text-center text-theme-sm dark:text-gray-400">
                              {area.area}
                           </TableCell>
                           <TableCell className="w-[15%] px-4 py-3 text-center text-theme-sm dark:text-gray-400">
                              {area.lote?.lote}
                           </TableCell>
                           <TableCell className="w-[10%] px-4 py-3 text-center text-theme-sm dark:text-gray-400">
                              {area.hect}
                           </TableCell>
                           <TableCell className="w-[10%] px-4 py-3 text-center text-theme-sm dark:text-gray-400">
                              {area.hectplant}
                           </TableCell>
                           <TableCell className="w-[10%] px-4 py-3 text-center text-theme-sm dark:text-gray-400">
                              {area.plantas}
                           </TableCell>
                           <TableCell className="w-[20%] px-4 py-3 text-center text-theme-sm dark:text-gray-400">
                              <div className="flex items-center justify-center gap-3">
                                 <Button
                                    startIcon={<FaPen />}
                                    onClick={() => editarArea(area.idarea)}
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
   )
}

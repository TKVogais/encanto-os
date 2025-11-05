'use client'

import React from "react"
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
import { useSeguradoras } from "@/context/context.seguradoras"
import { Seguradora } from "@/types/types.seguradoras"

interface PropsTabelaSeguradoras {
   openModal: () => void
}

export default function TabelaSeguradoras({ openModal }: PropsTabelaSeguradoras) {
   const { libs, states } = useSeguradoras()

   const editarSeguradora = async (idseguradora: number) => {
      libs.updateState("mode", "update")
      const seguradoraSelecionada = states.seguradoras.find(
         (s: Seguradora) => s.idseguradora === idseguradora
      )
      if (seguradoraSelecionada) {
         libs.updateStates({
            seguradora: seguradoraSelecionada,
            seguradoraSelecionada
         })
      }
      await delay(10)
      openModal()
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
                        className="w-[10%] px-4 py-3 text-base text-gray-500 text-center dark:text-gray-400"
                     >
                        ID
                     </TableCell>
                     <TableCell
                        isHeader
                        className="w-[25%] px-4 py-3 text-base text-gray-500 text-center dark:text-gray-400"
                     >
                        Nome
                     </TableCell>
                     <TableCell
                        isHeader
                        className="w-[20%] px-4 py-3 text-base text-gray-500 text-center dark:text-gray-400"
                     >
                        CNPJ/CPF
                     </TableCell>
                     <TableCell
                        isHeader
                        className="w-[20%] px-4 py-3 text-base text-gray-500 text-center dark:text-gray-400"
                     >
                        E-mail
                     </TableCell>
                     <TableCell
                        isHeader
                        className="w-[15%] px-4 py-3 text-base text-gray-500 text-center dark:text-gray-400"
                     >
                        Telefone
                     </TableCell>
                     <TableCell
                        isHeader
                        className="w-[10%] px-4 py-3 text-base text-gray-500 text-center dark:text-gray-400"
                     >
                        Ações
                     </TableCell>
                  </TableRow>
               </TableHeader>

               {/* Table Body */}
               <TableBody className="divide-y divide-gray-100 dark:divide-white/[0.05]">
                  {states.seguradoras.map((seguradora: Seguradora) => (
                     <TableRow key={seguradora.idseguradora}>
                        <TableCell className="w-[10%] px-4 py-3 text-center text-theme-sm dark:text-gray-400">
                           {seguradora.idseguradora}
                        </TableCell>
                        <TableCell className="w-[25%] px-4 py-3 text-center text-theme-sm dark:text-gray-400">
                           {seguradora.pessoa?.name} {seguradora.pessoa?.sobrenome}
                        </TableCell>
                        <TableCell className="w-[20%] px-4 py-3 text-center text-theme-sm dark:text-gray-400">
                           {seguradora.pessoa?.cpfcnpj}
                        </TableCell>
                        <TableCell className="w-[20%] px-4 py-3 text-center text-theme-sm dark:text-gray-400">
                           {seguradora.pessoa?.email}
                        </TableCell>
                        <TableCell className="w-[15%] px-4 py-3 text-center text-theme-sm dark:text-gray-400">
                           {seguradora.pessoa?.telefone}
                        </TableCell>
                        <TableCell className="w-[10%] px-4 py-3 text-center text-theme-sm dark:text-gray-400">
                           <div className="flex items-center justify-center gap-3">
                              <Button
                                 startIcon={<FaPen />}
                                 onClick={() => editarSeguradora(seguradora.idseguradora)}
                              >
                                 Editar
                              </Button>
                           </div>
                        </TableCell>
                     </TableRow>
                  ))}
               </TableBody>
            </Table>
         </div>
      </div>
   )
}

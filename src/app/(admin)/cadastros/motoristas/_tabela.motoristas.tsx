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
import { Motorista } from "@/types/types.motoristas"
import { useMotoristas } from "@/context/context.motoristas"

interface PropsTabelaMotoristas {
   openModal: () => void
}

export default function TabelaMotoristas({ openModal }: PropsTabelaMotoristas) {
   const { libs, states } = useMotoristas()

   const editarMotorista = async (idmotorista: number) => {
      libs.updateState("mode", "update")
      const motoristaSelecionado = states.motoristas.find(
         (m: Motorista) => m.idmotorista === idmotorista
      )
      if (motoristaSelecionado) {
         libs.updateStates({
            motorista: motoristaSelecionado,
            motoristaSelecionado,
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
                        className="w-[30%] px-4 py-3 text-base text-gray-500 text-center dark:text-gray-400"
                     >
                        Nome
                     </TableCell>
                     <TableCell
                        isHeader
                        className="w-[20%] px-4 py-3 text-base text-gray-500 text-center dark:text-gray-400"
                     >
                        CPF
                     </TableCell>
                     <TableCell
                        isHeader
                        className="w-[20%] px-4 py-3 text-base text-gray-500 text-center dark:text-gray-400"
                     >
                        CNH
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
                  {states.motoristas.map((motorista: Motorista) => (
                     <TableRow key={motorista.idmotorista}>
                        <TableCell className="w-[10%] px-4 py-3 text-center text-theme-sm dark:text-gray-400">
                           {motorista.idmotorista}
                        </TableCell>
                        <TableCell className="w-[30%] px-4 py-3 text-center text-theme-sm dark:text-gray-400">
                           {motorista.pessoa?.name}
                        </TableCell>
                        <TableCell className="w-[20%] px-4 py-3 text-center text-theme-sm dark:text-gray-400">
                           {motorista.pessoa?.cpfcnpj}
                        </TableCell>
                        <TableCell className="w-[20%] px-4 py-3 text-center text-theme-sm dark:text-gray-400">
                           {motorista.cnh}
                        </TableCell>
                        <TableCell className="w-[20%] px-4 py-3 text-center text-theme-sm dark:text-gray-400">
                           <div className="flex items-center justify-center gap-3">
                              <Button
                                 startIcon={<FaPen />}
                                 onClick={() => editarMotorista(motorista.idmotorista)}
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

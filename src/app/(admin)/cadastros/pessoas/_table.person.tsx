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
import { usePerson } from "@/context/context.person";
import { Person } from "@/types/types.person";
import { delay } from "@/lib/delay";

export default function TablePerson() {

   const { libs, states } = usePerson()

  

   useEffect(() => {
       const loadPessoas = async () => {
      await libs.loadPessoas(false)
   }
      loadPessoas()
   }, [])

   const selectUpdatePessoa = async (idpessoa: number) => {
      libs.updateState("mode", "update")
      const selectedPerson = states.persons.find((person: Person) => person.idpessoa === idpessoa)
      if (selectedPerson)
         libs.updateStates({
            person: selectedPerson,
            selectedPerson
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
                        Nome
                     </TableCell>
                     <TableCell
                        isHeader
                        className="px-4 py-3 text-base text-gray-500 text-center dark:text-gray-400 w-[15%]"
                     >
                        Tipo Pessoa
                     </TableCell>
                     <TableCell
                        isHeader
                        className="px-4 py-3 text-base text-gray-500 text-center dark:text-gray-400 w-[25%]"
                     >
                        CPF/CNPJ
                     </TableCell>
                     <TableCell
                        isHeader
                        className="px-4 py-3 text-base text-gray-500 text-center dark:text-gray-400 w-[20%]"
                     >
                        Ações
                     </TableCell>
                  </TableRow>
               </TableHeader>

               <TableBody className="divide-y divide-gray-100 dark:divide-white/[0.05]">
                  {states.load ? (
                     <TableRow>
                        <td colSpan={5} className="px-4 py-6 text-center text-gray-500 dark:text-gray-400">
                           Carregando pessoas...
                        </td>
                     </TableRow>
                  ) : states.persons.filter(Boolean).length === 0 ? (
                     <TableRow>
                        <td colSpan={5} className="px-4 py-6 text-xl text-center text-gray-500 dark:text-gray-400">
                           Nenhuma pessoa foi encontrada.
                        </td>
                     </TableRow>
                  ) : (
                     states.persons
                        .filter(person => person !== null && person !== undefined) // 🔹 Filtra nulls/undefined
                        .map((person: Person) => (
                           <TableRow key={person.idpessoa}>
                              <TableCell className="px-4 py-3 text-center text-500 text-theme-sm dark:text-gray-400">
                                 {person.idpessoa}
                              </TableCell>

                              <TableCell className="px-4 py-3 text-center">
                                 <div className="flex items-center justify-left gap-3 ml-24">
                                    <div className="w-10 h-10 flex-shrink-0 overflow-hidden rounded-full">
                                       <Image
                                          width={50}
                                          height={50}
                                          src={person.urlimage ?? ""}
                                          alt={`${person.name} ${person.sobrenome}`}
                                       />
                                    </div>
                                    <div className="min-w-0">
                                       <span className="block text-base font-medium text-gray-800 dark:text-white/90 truncate">
                                          {`${person.name ?? ""} ${person.sobrenome ?? ""}`}
                                       </span>
                                    </div>
                                 </div>
                              </TableCell>

                              <TableCell className="px-4 py-3 text-center text-500 text-theme-sm dark:text-gray-400">
                                 {person.tipopessoa === "F" ? "Pessoa Física" : "Pessoa Jurídica"}
                              </TableCell>

                              <TableCell className="px-4 py-3 text-center text-500 text-theme-sm dark:text-gray-400">
                                 {person.cpfcnpj ?? "-"}
                              </TableCell>

                              <TableCell className="px-4 py-3 text-center text-500 text-theme-sm dark:text-gray-400">
                                 <Button
                                    startIcon={<FaPen />}
                                    onClick={() => selectUpdatePessoa(person.idpessoa)}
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


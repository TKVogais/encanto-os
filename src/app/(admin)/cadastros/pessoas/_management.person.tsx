'use client'
import Button from "@/components/ui/button/Button";
import { FaPlus } from "react-icons/fa";
import TableBanks from "./_table.person";
import { ModalCreateUpdateBank } from "./_create.update.person";
import { usePerson } from "@/context/context.person";
import { HiArrowPath } from "react-icons/hi2";
import { Tooltip } from "@/components/ui/tooltip";
import { Loader } from "@/components/ui/loader";
export default function ManagementPersons() {

   const { states, libs } = usePerson()
  
   const createPerson = () => {
      libs.updateState("mode", "create")
      libs.openModal()
   }

   const classNameLoaderButton = `w-10 h-10 rounded-full ${states.load ? "bg-transparent hover:bg-transparent" : "bg-brand-500 hover:bg-brand-600 "}border border-blue-300 flex items-center justify-center transition`

   return (
      <div className="min-h-[565px] rounded-xl border border-gray-200 bg-white p-2 dark:border-gray-800 dark:bg-white/[0.03]">
         {/* Container interno com flex vertical */}
         <div className="flex flex-col h-full">
            {/* Linha superior: Cabeçalho + Bottom Bar - 50% da altura */}
            <div className="flex h-1/2 border-b border-gray-200 dark:border-gray-800">
               {/* Cabeçalho - 50% da largura */}
               <div className="flex flex-1 items-center justify-start gap-3 p-3 border-gray-200 dark:border-gray-800">
                  <h1 className="text-xl font-semibold">Cadastro de Pessoas</h1>

                  <div className={classNameLoaderButton}>
                     <Tooltip
                        content={states.load ? "Carregando..." : "Atualizar"}
                        position="top"
                     >
                        {states.load ?
                           <Loader sizeClassName={""} /> :
                           <Button
                              startIcon={<HiArrowPath color="#fff" size={22} fontWeight={"bold"} />}
                              className="w-full h-full flex items-center justify-center bg-transparent hover:bg-transparent text-white"
                              onClick={async () => { await libs.loadPessoas(true) }}
                           >
                              {``}
                           </Button>    
                        }
                     </Tooltip>
                  </div>
               </div>
               {/* Botões alinhados à direita */}
               <div className="flex-1 flex items-center justify-end gap-2 pr-1 pb-2">
                  <Button startIcon={<FaPlus />} onClick={createPerson}>
                     Nova Pessoa
                  </Button>
               </div>
            </div>
            {/* Área da tabela - 50% da altura */}
            <div className="flex-1 p-4 overflow-auto h-full">
               <TableBanks/>
               <ModalCreateUpdateBank />
            </div>
         </div>
      </div>
   );
}

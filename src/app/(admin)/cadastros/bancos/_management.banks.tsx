'use client'

import Button from "@/components/ui/button/Button";
import { FaPlus } from "react-icons/fa";
import TableBanks from "./_table.banks";
import { ModalCreateUpdateBank } from "./_create.update.bank";
import { useBank } from "@/context/context.banks";
import { HeaderGerenciamento } from "@/components/ui/header-gerenciamento";

export default function ManagementBanks() {

   const { states, libs } = useBank()
 
   const createBank = () => {
      libs.updateState("mode", "create")
      libs.openModal()
   }

   return (
      <div className="min-h-[565px] rounded-xl border border-gray-200 bg-white p-2 dark:border-gray-800 dark:bg-white/[0.03]">
         {/* Container interno com flex vertical */}
         <div className="flex flex-col h-full">
            {/* Linha superior: Cabeçalho + Bottom Bar - 50% da altura */}
            <div className="flex h-1/2 border-b border-gray-200 dark:border-gray-800">
               {/* Cabeçalho - 50% da largura */}
               <HeaderGerenciamento
                  title="Cadastro de Bancos"
                  load={states.load}
                  loadData={libs.loadBancos}
               />

               {/* Botões alinhados à direita */}
               <div className="flex-1 flex items-center justify-end gap-2 pr-1 pb-2">
                  <Button startIcon={<FaPlus />} onClick={createBank}>
                     Novo Banco
                  </Button>
               </div>
            </div>
            {/* Área da tabela - 50% da altura */}
            <div className="flex-1 p-4 overflow-auto h-full">
               <TableBanks />
               <ModalCreateUpdateBank />
            </div>
         </div>
      </div>
   );
}

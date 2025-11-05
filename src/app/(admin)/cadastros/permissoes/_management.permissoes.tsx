'use client'

import Button from "@/components/ui/button/Button";
import { FaPlus } from "react-icons/fa";
import { usePermissoes } from "@/context/context.permissoes";
import TablePermissoes from "./_table.permissoes";
import { ModalCreateUpdatePermissoes } from "./_create.update.permissoes";

export default function ManagementPermissoes() {

   const { libs } = usePermissoes()

   const createPermissao = () => {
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
               <div className="flex-1 p-3 items-center border-gray-200 dark:border-gray-800">
                  <h1 className="text-xl font-semibold">Cadastro de Permissões</h1>
               </div>

               {/* Botões alinhados à direita */}
               <div className="flex-1 flex items-center justify-end gap-2 pr-1 pb-2">
                  <Button startIcon={<FaPlus />} onClick={createPermissao}>
                     Nova Permissão
                  </Button>
               </div>
            </div>
            {/* Área da tabela - 50% da altura */}
            <div className="flex-1 p-4 overflow-auto h-full">
               <TablePermissoes />
               <ModalCreateUpdatePermissoes />
            </div>
         </div>
      </div>
   );
}

'use client'
import Button from "@/components/ui/button/Button";
import { FaPlus } from "react-icons/fa";
import { useModal } from "@/hooks/useModal";

import TabelaLotes from "./_tabela.lotes";
import { useFuncoesColheita } from "@/context/context.funcoes.colheita";
import { ModalCriarEditarFuncoesColheita } from "./_criar.editar.funcoes";

export default function GerencimentoFuncoesColheita() {

   const {  libs } = useFuncoesColheita()
   const { isOpen, openModal, closeModal } = useModal()

   const cadastrarLote = () => {
      libs.updateState("mode", "create")
      openModal()
   }

   return (
      <div className="min-h-[565px] rounded-xl border border-gray-200 bg-white p-2 dark:border-gray-800 dark:bg-white/[0.03]">
         {/* Container interno com flex vertical */}
         <div className="flex flex-col h-full">
            {/* Linha superior: Cabeçalho + Bottom Bar - 50% da altura */}
            <div className="flex h-1/2 border-b border-gray-200 dark:border-gray-800">
               {/* Cabeçalho - 50% da largura */}
               <div className="flex-1 p-3 items-center border-gray-200 dark:border-gray-800">
                  <h1 className="text-xl font-semibold">
                     Cadastro Funções de Colheita
                  </h1>
               </div>

               {/* Botões alinhados à direita */}
               <div className="flex-1 flex items-center justify-end gap-2 pr-1 pb-2">
                  <Button startIcon={<FaPlus />} onClick={cadastrarLote}>
                     Novo Função
                  </Button>
               </div>
            </div>
            {/* Área da tabela - 50% da altura */}
            <div className="flex-1 p-4 overflow-auto h-full">
               <TabelaLotes openModal={openModal} />
               <ModalCriarEditarFuncoesColheita isOpen={isOpen} closeModal={closeModal} />
            </div>
         </div>
      </div>
   );
}

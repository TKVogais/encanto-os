'use client'
import Button from "@/components/ui/button/Button";
import { FaPlus } from "react-icons/fa";
import TabelaFitas from "./_tabela.fitas";
import { useFitas } from "@/context/context.fitas";
import { ModalCriarEditarFitas } from "./_criar.editar.fitas";
import { HeaderGerenciamento } from "@/components/ui/header-gerenciamento";

export default function GerenciamentoFitas() {

   const { states: statesFitas, libs: libsFitas } = useFitas()
   
   const cadastrarFita = () => {
      libsFitas.updateState("mode", "create")
      libsFitas.openModal()
   }
   
   return (
      <div className="min-h-[565px] rounded-xl border border-gray-200 bg-white p-2 dark:border-gray-800 dark:bg-white/[0.03]">
         {/* Container interno com flex vertical */}
         <div className="flex flex-col h-full">
            {/* Linha superior: Cabeçalho + Bottom Bar - 50% da altura */}
            <div className="flex h-1/2 border-b border-gray-200 dark:border-gray-800">
               {/* Cabeçalho - 50% da largura */}
               <HeaderGerenciamento
                  title="Cadastro de Fitas"
                  load={statesFitas.load}
                  loadData={libsFitas.loadFitas}
               />

               {/* Botões alinhados à direita */}
               <div className="flex-1 flex items-center justify-end gap-2 pr-1 pb-2">
                  <Button startIcon={<FaPlus />} onClick={cadastrarFita}>
                     Nova Fita
                  </Button>
               </div>
            </div>
            {/* Área da tabela - 50% da altura */}
            <div className="flex-1 p-4 overflow-auto h-full">
               <TabelaFitas />
               <ModalCriarEditarFitas />
            </div>
         </div>
      </div>
   );
}

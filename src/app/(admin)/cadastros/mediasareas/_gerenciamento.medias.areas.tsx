'use client'
import Button from "@/components/ui/button/Button";
import { FaPlus } from "react-icons/fa";
import TabelaLotes from "./_tabela.media.area";
import { ModalCriarEditarMediasAreas } from "./_criar.editar.media.areas";
import { useMediasAreas } from "@/context/context.mediasareas";
import { HeaderGerenciamento } from "@/components/ui/header-gerenciamento";

export default function GerenciamentoMediasAreas() {

   const { states: statesMediasAreas, libs: libsMediasAreas } = useMediasAreas()

   const cadastrarArea = () => {
      libsMediasAreas.updateState("mode", "create")
      libsMediasAreas.openModal()
   }

   return (
      <div className="min-h-[565px] rounded-xl border border-gray-200 bg-white p-2 dark:border-gray-800 dark:bg-white/[0.03]">
         {/* Container interno com flex vertical */}
         <div className="flex flex-col h-full">
            {/* Linha superior: Cabeçalho + Bottom Bar - 50% da altura */}
            <div className="flex h-1/2 border-b border-gray-200 dark:border-gray-800">
               {/* Cabeçalho - 50% da largura */}
               <HeaderGerenciamento
                  title="Cadastro de Médias de Área"
                  load={statesMediasAreas.load}
                  loadData={libsMediasAreas.loadMediasAreas}
               />

               {/* Botões alinhados à direita */}
               <div className="flex-1 flex items-center justify-end gap-2 pr-1 pb-2">
                  <Button startIcon={<FaPlus />} onClick={cadastrarArea}>
                     Nova Média
                  </Button>
               </div>
            </div>
            {/* Área da tabela - 50% da altura */}
            <div className="flex-1 p-4 overflow-auto h-full">
               <TabelaLotes  />
               <ModalCriarEditarMediasAreas/>
            </div>
         </div>
      </div>
   );
}

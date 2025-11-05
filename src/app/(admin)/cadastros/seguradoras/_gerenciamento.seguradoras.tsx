'use client'
import Button from "@/components/ui/button/Button";
import { FaPlus } from "react-icons/fa";
import { useModal } from "@/hooks/useModal";
import TabelaSeguradoras from "./_tabela.motoristas";
import { useSeguradoras } from "@/context/context.seguradoras";
import { ModalCriarEditarSeguradoras } from "./_criar.editar.seguradoras";


export default function GerenciamentoSeguradoras() {

   const { libs } = useSeguradoras()
   const { isOpen, openModal, closeModal } = useModal()

   const cadastrarSeguradora = () => {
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
                     Cadastro de Seguradoras
                  </h1>
               </div>

               {/* Botões alinhados à direita */}
               <div className="flex-1 flex items-center justify-end gap-2 pr-1 pb-2">
                  <Button startIcon={<FaPlus />} onClick={cadastrarSeguradora}>
                     Nova Seguradora
                  </Button>
               </div>
            </div>
            {/* Área da tabela - 50% da altura */}
            <div className="flex-1 p-4 overflow-auto h-full">
               <TabelaSeguradoras openModal={openModal} />
               <ModalCriarEditarSeguradoras isOpen={isOpen} closeModal={closeModal} />
            </div>
         </div>
      </div>
   );
}

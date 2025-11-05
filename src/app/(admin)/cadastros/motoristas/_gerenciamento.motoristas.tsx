'use client'
import Button from "@/components/ui/button/Button";
import { FaPlus } from "react-icons/fa";
import { useModal } from "@/hooks/useModal";
import { ModalCriarEditarMotoristas } from "./_criar.editar.motoristas";
import { useMotoristas } from "@/context/context.motoristas";
import TabelaMotoristas from "./_tabela.motoristas";

export default function GerenciamentoMotorista() {

   const { libs } = useMotoristas()
   const { isOpen, openModal, closeModal } = useModal()

   const cadastrarMotorista = () => {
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
                     Cadastro de Motoristas
                  </h1>
               </div>

               {/* Botões alinhados à direita */}
               <div className="flex-1 flex items-center justify-end gap-2 pr-1 pb-2">
                  <Button startIcon={<FaPlus />} onClick={cadastrarMotorista}>
                     Novo Motorista
                  </Button>
               </div>
            </div>
            {/* Área da tabela - 50% da altura */}
            <div className="flex-1 p-4 overflow-auto h-full">
               <TabelaMotoristas openModal={openModal} />
               <ModalCriarEditarMotoristas isOpen={isOpen} closeModal={closeModal} />
            </div>
         </div>
      </div>
   );
}

'use client'
import Button from "@/components/ui/button/Button";
import { FaPlus } from "react-icons/fa";
import { useColheitas } from "@/context/context.colheita";
import { HeaderGerenciamento } from "@/components/ui/header-gerenciamento";
import TabelaColheitas from "./_tabela.colheitas";
import { ModalCriarEditarColheitas } from "./_criar.editar.colheitas";

export default function GerenciamentoColheitas() {
  const { states: statesColheitas, libs: libsColheitas } = useColheitas();
 
  const cadastrarColheita = () => {
    libsColheitas.updateState("mode", "create");
    libsColheitas.updateStates({ colheita: { ...statesColheitas.colheita, idcolheita: 0 } });
    libsColheitas.openModal();
  };

  return (
    <div className="min-h-[565px] rounded-xl border border-gray-200 bg-white p-2 dark:border-gray-800 dark:bg-white/[0.03]">
      <div className="flex flex-col h-full">
        <div className="flex h-1/2 border-b border-gray-200 dark:border-gray-800">
          <HeaderGerenciamento
            title="Cadastro de Colheitas"
            load={statesColheitas.load}
            loadData={libsColheitas.loadColheitas}
          />
          <div className="flex-1 flex items-center justify-end gap-2 pr-1 pb-2">
            <Button startIcon={<FaPlus />} onClick={cadastrarColheita}>Nova Colheita</Button>
          </div>
        </div>
        <div className="flex-1 p-4 overflow-auto h-full">
          <TabelaColheitas  />
          <ModalCriarEditarColheitas />
        </div>
      </div>
    </div>
  );
}

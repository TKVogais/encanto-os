// src/app/(admin)/cadastros/cortecoracoes/_gerenciamento.cortecoracoes.tsx
'use client'
import Button from "@/components/ui/button/Button";
import { FaPlus } from "react-icons/fa";
import { useCorteCoracoes } from "@/context/context.corte.coracao";
import TabelaCortes from "./_tabela";
import { ModalCorteCoracao } from "./_modal";
import { HeaderGerenciamento } from "@/components/ui/header-gerenciamento";

export default function GerenciamentoCortes() {
  const { states: statesCorte, libs: libsCorte } = useCorteCoracoes();
  
  return (
    <div className="min-h-[565px] rounded-xl border border-gray-200 bg-white p-2 dark:border-gray-800">
      <div className="flex flex-col h-full">
        <div className="flex h-1/2 border-b border-gray-200">
          <HeaderGerenciamento
            title="Cadastro Corte de Coração"
            load={statesCorte.load}
            loadData={libsCorte.loadCortes}
          />
          <div className="flex-1 flex items-center justify-end gap-2 pr-1 pb-2">
            <Button startIcon={<FaPlus />} onClick={() => { libsCorte.updateState("mode", "create"); libsCorte.openModal(); }}>
              Novo Corte
            </Button>
          </div>
        </div>

        <div className="flex-1 p-4 overflow-auto h-full">
          <TabelaCortes />
          <ModalCorteCoracao />
        </div>
      </div>
    </div>
  );
}

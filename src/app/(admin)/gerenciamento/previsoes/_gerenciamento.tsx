
'use client'
import { HeaderGerenciamento } from "@/components/ui/header-gerenciamento";
import { usePrevisoes } from "@/context/context.previsao";
import TabelaPrevisoes from "./_tabela";

export default function GerenciamentoPrevisoes() {
  const { states, libs } = usePrevisoes();

  return (
    <div className="min-h-[565px] rounded-xl border border-gray-200 bg-white p-2 dark:border-gray-800">
      <div className="flex flex-col h-full">
        <div className="flex h-1/2 border-b border-gray-200">
          <HeaderGerenciamento
            title="Previsões de Colheita"
            load={states.load}
            loadData={libs.loadPrevisoes}
            showButton={false}
          />
        </div>

        <div className="flex-1 p-4 overflow-auto h-full">
          <TabelaPrevisoes/> 
        </div>
      </div>
    </div>
  );
}

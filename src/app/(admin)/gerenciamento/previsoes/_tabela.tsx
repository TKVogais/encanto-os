// src/app/(admin)/cadastros/cortecoracoes/_tabela.cortecoracoes.tsx
'use client'
import React, { useEffect } from "react";
import { Table, TableBody, TableCell, TableHeader, TableRow } from "@/components/ui/table";
import { darkenColor } from "../../cadastros/fitas/_tabela.fitas";
import { usePrevisoes } from "@/context/context.previsao";
import { Previsao } from "@/types/types.previsao";

export default function TabelaPrevisoes() {
  const { libs, states } = usePrevisoes();


  useEffect(() => {
    const load = async () => {
      await libs.loadPrevisoes(false)
    };
    load();
    

  }, []);


  return (
    <div className="w-full h-full overflow-auto">
      <div className="w-full h-auto min-w-full max-h-[550px] overflow-auto">
        <Table className="w-full table-auto border-collapse">
          <TableHeader className="sticky top-0 bg-white dark:bg-gray-900 border-b z-10">
            <TableRow>
              <TableCell isHeader className="w-[5%] px-4 py-3 text-center">ID</TableCell>
              <TableCell isHeader className="w-[15%] px-4 py-3 text-center">Área</TableCell>
              <TableCell isHeader className="w-[12%] px-4 py-3 text-center">Fita</TableCell>
              <TableCell isHeader className="w-[10%] px-4 py-3 text-center">Corações</TableCell>
              <TableCell isHeader className="w-[10%] px-4 py-3 text-center">Semana</TableCell>
              <TableCell isHeader className="w-[8%] px-4 py-3 text-center">Ano</TableCell>
            </TableRow>
          </TableHeader>

          <TableBody className="divide-y divide-gray-100">
            {states.load ? (
              // 🔄 Exibe um loading enquanto busca os dados
              <TableRow>
                <td
                  colSpan={8}
                  className="px-4 py-6 text-center text-gray-500 text-xl dark:text-gray-400"
                >
                  Carregando previsões de colheita...
                </td>
              </TableRow>
            ) : states.previsoes.length === 0 ? (
              // ⚠️ Exibe mensagem quando não há dados
              <TableRow>
                <td
                  colSpan={8}
                  className="px-4 py-6 text-xl text-center text-gray-500 dark:text-gray-400"
                >
                  Nenhuma previsão foi encontrada!
                </td>
              </TableRow>
            ) :
              (
                states.previsoes.map((ma: Previsao) => (
                  <TableRow key={ma.idprevisao}>
                    <TableCell className="w-[5%] px-4 py-3 text-center">{ma.idprevisao}</TableCell>
                    <TableCell className="w-[15%] px-4 py-3 text-center">{ma.area?.area}</TableCell>
                    <TableCell className="w-[12%] px-4 py-3 text-center">
                      <div className="flex items-center justify-left gap-4">
                        <div
                          className="w-10 h-10 flex-shrink-0 rounded-full shadow-sm border"
                          style={{
                            backgroundColor: ma?.fita?.hex ?? "#ffff",
                            borderColor: darkenColor(ma?.fita?.hex ?? "#ffff", 10),
                          }}
                        />
                        <div className="min-w-0">
                          <span className="block text-base font-medium text-gray-800 dark:text-white/90 truncate">
                            {ma?.fita?.fita}
                          </span>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="w-[10%] px-4 py-3 text-center">{ma.previsao}</TableCell>
                    <TableCell className="w-[10%] px-4 py-3 text-center">{ma.semana}</TableCell>
                    <TableCell className="w-[8%] px-4 py-3 text-center">{ma.ano}</TableCell>
                  </TableRow>
                ))
              )
            }
          </TableBody>
        </Table>
      </div>
    </div>
  );
}

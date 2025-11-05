// src/app/(admin)/cadastros/cortecoracoes/_tabela.cortecoracoes.tsx
'use client'
import React, { useEffect } from "react";
import { Table, TableBody, TableCell, TableHeader, TableRow } from "@/components/ui/table";
import Button from "@/components/ui/button/Button";
import { FaPen } from "react-icons/fa";
import { delay } from "@/lib/delay";
import { useCorteCoracoes } from "@/context/context.corte.coracao";
import { CorteCoracao } from "@/types/types.corte.coracao";
import { darkenColor } from "../../cadastros/fitas/_tabela.fitas";

export default function TabelaCortes() {
  const { libs, states } = useCorteCoracoes();



  useEffect(() => {
    const load = async () => {
      await libs.loadCortes(false);
    };
    load();
    
  }, []);

  const editar = async (id: number) => {
    libs.updateState("mode", "update");
    const sel = states.cortes.find(c => c.idcortecoracao === id);
    if (sel) {
      libs.updateStates({ corteCoracao: sel, corteCoracaoSelecionado: sel });
    }
    await delay(10);
    libs.openModal();
  };

  const fmtDate = (d: string | Date) => {
    if (!d) return "";
    const dt = new Date(d);
    return dt.toLocaleDateString("pt-BR");
  };

  return (
    <div className="w-full h-full overflow-auto">
      <div className="w-full h-auto min-w-full max-h-[520px] overflow-auto">
        <Table className="w-full table-auto border-collapse">
          <TableHeader className="sticky top-0 bg-white dark:bg-gray-900 border-b z-10">
            <TableRow>
              <TableCell isHeader className="w-[5%] px-4 py-3 text-center">ID</TableCell>
              <TableCell isHeader className="w-[12%] px-4 py-3 text-center">Data</TableCell>
              <TableCell isHeader className="w-[15%] px-4 py-3 text-center">Área</TableCell>
              <TableCell isHeader className="w-[12%] px-4 py-3 text-center">Fita</TableCell>
              <TableCell isHeader className="w-[10%] px-4 py-3 text-center">Corações</TableCell>
              <TableCell isHeader className="w-[10%] px-4 py-3 text-center">Semana</TableCell>
              <TableCell isHeader className="w-[8%] px-4 py-3 text-center">Ano</TableCell>
              <TableCell isHeader className="w-[18%] px-4 py-3 text-center">Ações</TableCell>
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
                  Carregando cortes de coração...
                </td>
              </TableRow>
            ) : states.cortes.length === 0 ? (
              // ⚠️ Exibe mensagem quando não há dados
              <TableRow>
                <td
                  colSpan={8}
                  className="px-4 py-6 text-xl text-center text-gray-500 dark:text-gray-400"
                >
                  Nenhum corte de coração foi encontrado!
                </td>
              </TableRow>
            ) :
              (
                states.cortes.map((ma: CorteCoracao) => (
                  <TableRow key={ma.idcortecoracao}>
                    <TableCell className="w-[5%] px-4 py-3 text-center">{ma.idcortecoracao}</TableCell>
                    <TableCell className="w-[12%]px-4 py-3 text-center">{fmtDate(ma.datacorte)}</TableCell>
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
                    <TableCell className="w-[10%] px-4 py-3 text-center">{ma.coracoes}</TableCell>
                    <TableCell className="w-[10%] px-4 py-3 text-center">{ma.semana}</TableCell>
                    <TableCell className="w-[8%] px-4 py-3 text-center">{ma.ano}</TableCell>
                    <TableCell className="w-[18%] px-4 py-3 text-center">
                      <div className="flex items-center justify-center gap-3">
                        <Button startIcon={<FaPen />} onClick={() => editar(ma.idcortecoracao)}>Editar</Button>
                      </div>
                    </TableCell>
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

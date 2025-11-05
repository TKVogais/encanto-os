'use client'

import React, { useEffect } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import Button from "@/components/ui/button/Button";
import { FaPen } from "react-icons/fa";
import { delay } from "@/lib/delay";
import { useColheitas } from "@/context/context.colheita";
import { Colheita } from "@/types/types.colheita";


export default function TabelaColheitas() {
  const { libs, states } = useColheitas();

  useEffect(() => {
    const loadColheitas = async () => {
      await libs.loadColheitas(false);
    };
    loadColheitas();
    
  }, []);

  const editarColheita = async (idcolheita: number) => {
    libs.updateState("mode", "update");
    const col = states.colheitas.find((c: Colheita) => c.idcolheita === idcolheita);
    if (col) {
      libs.updateStates({
        colheita: col,
        colheitaSelecionada: col,
      });
    }
    await delay(10);
    libs.openModal();
  };

  return (
    <div className="w-full h-full overflow-auto">
      <div className="w-full h-auto min-w-full max-h-[550px] overflow-auto">
        <Table className="w-full table-auto border-collapse">
          <TableHeader className="sticky top-0 bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-white/[0.05] z-10">
            <TableRow>
              <TableCell isHeader className="w-[5%] px-4 py-3 text-base text-gray-500 text-center dark:text-gray-400">ID</TableCell>
              <TableCell isHeader className="w-[10%] px-4 py-3 text-base text-gray-500 text-center dark:text-gray-400">Data</TableCell>
              <TableCell isHeader className="w-[10%] px-4 py-3 text-base text-gray-500 text-center dark:text-gray-400">Caixas</TableCell>
              <TableCell isHeader className="w-[10%] px-4 py-3 text-base text-gray-500 text-center dark:text-gray-400">Cachos</TableCell>
              <TableCell isHeader className="w-[10%] px-4 py-3 text-base text-gray-500 text-center dark:text-gray-400">Peso Cx (Kg)</TableCell>
              <TableCell isHeader className="w-[10%] px-4 py-3 text-base text-gray-500 text-center dark:text-gray-400">Média (Kg)</TableCell>
              <TableCell isHeader className="w-[10%] px-4 py-3 text-base text-gray-500 text-center dark:text-gray-400">Área</TableCell>
              <TableCell isHeader className="w-[20%] px-4 py-3 text-base text-gray-500 text-center dark:text-gray-400">Ações</TableCell>
            </TableRow>
          </TableHeader>

          <TableBody className="divide-y divide-gray-100 dark:divide-white/[0.05]">
            {states.load ? (
              <TableRow>
                <td colSpan={9} className="px-4 py-6 text-center text-gray-500 text-xl dark:text-gray-400">
                  Carregando colheitas...
                </td>
              </TableRow>
            ) : states.colheitas.length === 0 ? (
              <TableRow>
                <td colSpan={9} className="px-4 py-6 text-xl text-center text-gray-500 dark:text-gray-400">
                  Nenhuma colheita encontrada.
                </td>
              </TableRow>
            ) : (
              states.colheitas.map((col: Colheita) => (
                <TableRow key={col.idcolheita}>
                  <TableCell className="w-[5%] px-4 py-3 text-center text-theme-md dark:text-gray-400">{col.idcolheita}</TableCell>
                  <TableCell className="w-[10%] px-4 py-3 text-center text-theme-md dark:text-gray-400">{new Date(col.data).toLocaleDateString()}</TableCell>
                  <TableCell className="w-[10%] px-4 py-3 text-center text-theme-md dark:text-gray-400">{col.cxs}</TableCell>
                  <TableCell className="w-[10%] px-4 py-3 text-center text-theme-md dark:text-gray-400">{col.cachos}</TableCell>
                  <TableCell className="w-[10%] px-4 py-3 text-center text-theme-md dark:text-gray-400">{`${col.pesocx}`}</TableCell>
                  <TableCell className="w-[10%] px-4 py-3 text-center text-theme-md dark:text-gray-400">{`${Number(col.media).toFixed(2)}`}</TableCell>
                  <TableCell className="w-[10%] px-4 py-3 text-center text-theme-md dark:text-gray-400">{col.area?.area}</TableCell>
                  <TableCell className="w-[20%] px-4 py-3 text-center text-theme-md dark:text-gray-400">
                    <div className="flex items-center justify-center gap-3">
                      <Button startIcon={<FaPen />} onClick={() => editarColheita(col.idcolheita)}>Editar</Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}

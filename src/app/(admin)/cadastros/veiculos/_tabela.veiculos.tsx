import React from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableRow,
} from "../../../../components/ui/table";

import Button from "@/components/ui/button/Button";
import { FaPen } from "react-icons/fa";
import { delay } from "@/lib/delay";
import { useVeiculos } from "@/context/context.veiculos";
import { Veiculo } from "@/types/types.veiculos";

interface PropsTabelaVeiculos {
  openModal: () => void;
}

export default function TabelaVeiculos({ openModal }: PropsTabelaVeiculos) {
  const { libs, states } = useVeiculos();

  const editarVeiculo = async (idveiculo: number) => {
    libs.updateState("mode", "update");
    const veiculoSelecionado = states.veiculos.find(
      (veiculo: Veiculo) => veiculo.idveiculo === idveiculo
    );
    if (veiculoSelecionado) {
      libs.updateStates({
        veiculo: veiculoSelecionado,
        veiculoSelecionado,
      });
    }
    await delay(10);
    openModal();
  };

  return (
    <div className="w-full h-full overflow-auto">
      <div className="w-full h-auto min-w-full max-h-[520px] overflow-auto">
        <Table className="w-full table-auto border-collapse">
          {/* Table Header fixo */}
          <TableHeader className="sticky top-0 bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-white/[0.05] z-10">
            <TableRow>
              <TableCell
                isHeader
                className="w-[5%] px-4 py-3 text-base text-gray-500 text-center dark:text-gray-400"
              >
                ID
              </TableCell>
              <TableCell
                isHeader
                className="w-[15%] px-4 py-3 text-base text-gray-500 text-center dark:text-gray-400"
              >
                Placa
              </TableCell>
              <TableCell
                isHeader
                className="w-[25%] px-4 py-3 text-base text-gray-500 text-center dark:text-gray-400"
              >
                Proprietário
              </TableCell>
              <TableCell
                isHeader
                className="w-[20%] px-4 py-3 text-base text-gray-500 text-center dark:text-gray-400"
              >
                Tipo de Veículo
              </TableCell>
              <TableCell
                isHeader
                className="w-[10%] px-4 py-3 text-base text-gray-500 text-center dark:text-gray-400"
              >
                Ano
              </TableCell>
              <TableCell
                isHeader
                className="w-[15%] px-4 py-3 text-base text-gray-500 text-center dark:text-gray-400"
              >
                Ações
              </TableCell>
            </TableRow>
          </TableHeader>

          {/* Table Body */}
          <TableBody className="divide-y divide-gray-100 dark:divide-white/[0.05]">
            {states.veiculos.map((veiculo: Veiculo) => (
              <TableRow key={veiculo.idveiculo}>
                <TableCell className="w-[5%] px-4 py-3 text-center text-theme-sm text-gray-600 dark:text-gray-400">
                  {veiculo.idveiculo}
                </TableCell>
                <TableCell className="w-[15%] px-4 py-3 text-center text-theme-sm text-gray-600 dark:text-gray-400">
                  {veiculo.placa}
                </TableCell>
                <TableCell className="w-[25%] px-4 py-3 text-center text-theme-sm text-gray-600 dark:text-gray-400">
                  {veiculo.proprietario?.name}
                </TableCell>
                <TableCell className="w-[20%] px-4 py-3 text-center text-theme-sm text-gray-600 dark:text-gray-400">
                  {veiculo.tiporodado}
                </TableCell>
                <TableCell className="w-[10%] px-4 py-3 text-center text-theme-sm text-gray-600 dark:text-gray-400">
                  {veiculo.anofabric}
                </TableCell>
                <TableCell className="w-[15%] px-4 py-3 text-center text-theme-sm text-gray-600 dark:text-gray-400">
                  <div className="flex items-center justify-center gap-3">
                    <Button
                      startIcon={<FaPen />}
                      onClick={() => editarVeiculo(veiculo.idveiculo)}
                    >
                      Editar
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}

'use client'

import React, { useEffect } from "react"
import { Table, TableBody, TableCell, TableHeader, TableRow } from "@/components/ui/table"
import Button from "@/components/ui/button/Button"
import { FaPen } from "react-icons/fa"
import { delay } from "@/lib/delay"
import { useMediasAreas } from "@/context/context.mediasareas"
import { MediaArea } from "@/types/types.mediasareas"
import Badge from "@/components/ui/badge/Badge"

export default function TabelaMediasAreas() {
  const { libs, states } = useMediasAreas()

  useEffect(() => {
    const loadMediasAreas = async () => {
      await libs.loadMediasAreas(false)
    }
    loadMediasAreas()
  }, [])

  const editarMediaArea = async (idmediaarea: number) => {
    libs.updateState("mode", "update")
    const mediaAreaSelecionada = states.mediasAreas.find((ma: MediaArea) => ma.idmediaarea === idmediaarea)
    if (mediaAreaSelecionada) {
      libs.updateStates({
        mediaArea: mediaAreaSelecionada,
        mediaAreaSelecionada
      })
    }
    await delay(10)
    libs.openModal()
  }

  return (
    <div className="w-full h-full overflow-auto">
      <div className="w-full h-auto min-w-full max-h-[520px] overflow-auto">
        <Table className="w-full table-auto border-collapse">
          <TableHeader className="sticky top-0 bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-white/[0.05] z-10">
            <TableRow>
              <TableCell isHeader className="w-[5%] px-4 py-3 text-base text-gray-500 text-center dark:text-gray-400">ID</TableCell>
              <TableCell isHeader className="w-[12%] px-4 py-3 text-base text-gray-500 text-center dark:text-gray-400">Área</TableCell>
              <TableCell isHeader className="w-[12%] px-4 py-3 text-base text-gray-500 text-center dark:text-gray-400">Média (Kg)</TableCell>
              <TableCell isHeader className="w-[12%] px-4 py-3 text-base text-gray-500 text-center dark:text-gray-400">Status</TableCell>
              <TableCell isHeader className="w-[20%] px-4 py-3 text-base text-gray-500 text-center dark:text-gray-400">Ações</TableCell>
            </TableRow>
          </TableHeader>

          <TableBody className="divide-y divide-gray-100 dark:divide-white/[0.05]">
            {states.load ? (
              // 🔄 Exibe um loading enquanto busca os dados
              <TableRow>
                <td
                  colSpan={7}
                  className="px-4 py-6 text-center text-gray-500 text-xl dark:text-gray-400"
                >
                  Carregando média das áreas...
                </td>
              </TableRow>
            ) : states.mediasAreas.length === 0 ? (
              // ⚠️ Exibe mensagem quando não há dados
              <TableRow>
                <td
                  colSpan={7}
                  className="px-4 py-6 text-xl text-center text-gray-500 dark:text-gray-400"
                >
                  Nenhuma média foi encontrada.
                </td>
              </TableRow>
            ) :
              (
                states.mediasAreas.map((ma: MediaArea) => (
                  <TableRow key={ma.idmediaarea}>
                    <TableCell className="w-[5%] px-4 py-3 text-center text-theme-sm dark:text-gray-400">{ma.idmediaarea}</TableCell>
                    <TableCell className="w-[12%] px-4 py-3 text-center text-theme-sm dark:text-gray-400">{ma.area.area}</TableCell>
                    <TableCell className="w-[12%] px-4 py-3 text-center text-theme-sm dark:text-gray-400">
                      {Number(ma.media).toFixed(2)}
                    </TableCell><TableCell className="w-[12%] px-4 py-3 text-center text-theme-sm dark:text-gray-400">
                      <Badge color={ma.status === "S" ? "success" : "error"}>
                        {ma.status == "S" ? "Ativada" : "Desativada"}
                      </Badge>
                    </TableCell>
                    <TableCell className="w-[20%] px-4 py-3 text-center text-theme-sm dark:text-gray-400">
                      <div className="flex items-center justify-center gap-3">
                        <Button startIcon={<FaPen />} onClick={() => editarMediaArea(ma.idmediaarea)}>Editar</Button>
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
  )
}

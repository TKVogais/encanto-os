'use client'

import React from "react"
import {
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableRow,
} from "../../../../components/ui/table"

import Button from "@/components/ui/button/Button"
import { FaPen } from "react-icons/fa"
import { delay } from "@/lib/delay"
import { useFuncoesColheita } from "@/context/context.funcoes.colheita"
import { FuncaoColheita } from "@/types/types.funcoes.colheita"

interface PropsFuncoesColheita {
  openModal: () => void
}

export default function TabelaFuncoesColheita({ openModal }: PropsFuncoesColheita) {
  const { libs, states } = useFuncoesColheita()

  const editarFuncao = async (idfuncao: number) => {
    libs.updateState("mode", "update")
    const funcaoSelecionada = states.funcoes.find(
      (funcao: FuncaoColheita) => funcao.idfuncao === idfuncao
    )
    if (funcaoSelecionada) {
      libs.updateStates({
        funcao: funcaoSelecionada,
        funcaoSelecionada,
      })
    }
    await delay(10)
    openModal()
  }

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
                className="w-[20%] px-4 py-3 text-base text-gray-500 text-center dark:text-gray-400"
              >
                Função
              </TableCell>
              <TableCell
                isHeader
                className="w-[40%] px-4 py-3 text-base text-gray-500 text-center dark:text-gray-400"
              >
                Descrição
              </TableCell>
              <TableCell
                isHeader
                className="w-[20%] px-4 py-3 text-base text-gray-500 text-center dark:text-gray-400"
              >
                Ações
              </TableCell>
            </TableRow>
          </TableHeader>

          {/* Table Body */}
          <TableBody className="divide-y divide-gray-100 dark:divide-white/[0.05]">
            {states.funcoes.map((funcao: FuncaoColheita) => (
              <TableRow key={funcao.idfuncao}>
                <TableCell className="w-[5%] px-4 py-3 text-center text-theme-sm dark:text-gray-400">
                  {funcao.idfuncao}
                </TableCell>
                <TableCell className="w-[20%] px-4 py-3 text-center text-theme-sm dark:text-gray-400">
                  {funcao.funcao}
                </TableCell>
                <TableCell className="w-[40%] px-4 py-3 text-center text-theme-sm dark:text-gray-400">
                  {funcao.descricao}
                </TableCell>
                <TableCell className="w-[20%] px-4 py-3 text-center text-theme-sm dark:text-gray-400">
                  <div className="flex items-center justify-center gap-3">
                    <Button
                      startIcon={<FaPen />}
                      onClick={() => editarFuncao(funcao.idfuncao)}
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
  )
}

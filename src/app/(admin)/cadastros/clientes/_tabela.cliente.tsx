'use client'

import React from "react"
import {
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

import Button from "@/components/ui/button/Button"
import { FaPen } from "react-icons/fa"
import { delay } from "@/lib/delay"
import { useClientes } from "@/context/context.clientes"
import { Cliente } from "@/types/types.clientes"


interface PropsTabelaClientes {
  openModal: () => void
}

export default function TabelaClientes({ openModal }: PropsTabelaClientes) {
  const { libs, states } = useClientes()

  const editarCliente = async (idcliente: number) => {
    libs.updateState("mode", "update")
    const clienteSelecionado = states.clientes.find(
      (c: Cliente) => c.idcliente === idcliente
    )
    if (clienteSelecionado) {
      libs.updateStates({
        cliente: clienteSelecionado,
        clienteSelecionado,
      })
    }
    await delay(10)
    openModal()
  }

  return (
    <div className="w-full h-full overflow-auto">
      <div className="w-full h-auto min-w-full max-h-[520px] overflow-auto">
        <Table className="w-full table-auto border-collapse">
          {/* Cabeçalho fixo */}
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
                Nome
              </TableCell>
              <TableCell
                isHeader
                className="w-[15%] px-4 py-3 text-base text-gray-500 text-center dark:text-gray-400"
              >
                Fantasia
              </TableCell>
              <TableCell
                isHeader
                className="w-[15%] px-4 py-3 text-base text-gray-500 text-center dark:text-gray-400"
              >
                CNPJ/CPF
              </TableCell>
              <TableCell
                isHeader
                className="w-[10%] px-4 py-3 text-base text-gray-500 text-center dark:text-gray-400"
              >
                Desconto
              </TableCell>
              <TableCell
                isHeader
                className="w-[10%] px-4 py-3 text-base text-gray-500 text-center dark:text-gray-400"
              >
                ICMS
              </TableCell>
              <TableCell
                isHeader
                className="w-[10%] px-4 py-3 text-base text-gray-500 text-center dark:text-gray-400"
              >
                Distância
              </TableCell>
              <TableCell
                isHeader
                className="w-[15%] px-4 py-3 text-base text-gray-500 text-center dark:text-gray-400"
              >
                Ações
              </TableCell>
            </TableRow>
          </TableHeader>

          {/* Corpo da tabela */}
          <TableBody className="divide-y divide-gray-100 dark:divide-white/[0.05]">
            {states.clientes.map((cliente: Cliente) => (
              <TableRow key={cliente.idcliente}>
                <TableCell className="w-[5%] px-4 py-3 text-center text-theme-sm dark:text-gray-400">
                  {cliente.idcliente}
                </TableCell>
                <TableCell className="w-[20%] px-4 py-3 text-center text-theme-sm dark:text-gray-400">
                  {cliente.pessoa.name} {cliente.pessoa.sobrenome}
                </TableCell>
                <TableCell className="w-[15%] px-4 py-3 text-center text-theme-sm dark:text-gray-400">
                  {cliente.fantasia}
                </TableCell>
                <TableCell className="w-[15%] px-4 py-3 text-center text-theme-sm dark:text-gray-400">
                  {cliente.pessoa.cpfcnpj}
                </TableCell>
                <TableCell className="w-[10%] px-4 py-3 text-center text-theme-sm dark:text-gray-400">
                  {cliente.desconto}%
                </TableCell>
                <TableCell className="w-[10%] px-4 py-3 text-center text-theme-sm dark:text-gray-400">
                  {cliente.icms}%
                </TableCell>
                <TableCell className="w-[10%] px-4 py-3 text-center text-theme-sm dark:text-gray-400">
                  {cliente.distancia} km
                </TableCell>
                <TableCell className="w-[15%] px-4 py-3 text-center text-theme-sm dark:text-gray-400">
                  <div className="flex items-center justify-center gap-3">
                    <Button
                      startIcon={<FaPen />}
                      onClick={() => editarCliente(cliente.idcliente)}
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

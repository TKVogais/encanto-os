'use client'

import InventarioCachos from "@/components/graficos/inventario.cachos";
import Button from "@/components/ui/button/Button";
import { Loader } from "@/components/ui/loader";
import { Tooltip } from "@/components/ui/tooltip";
import { useInventario } from "@/context/context.dashbord.invent";
import Image from "next/image";
import React from "react";
import { HiArrowPath } from "react-icons/hi2";
import { FaFilter } from "react-icons/fa";
import { ModalFiltrosInventario } from "./_modal";

export default function GraphPage() {
  const { states, libs } = useInventario()

  const classNameLoaderButton = `w-10 h-10 rounded-full ${states.load ? "bg-transparent hover:bg-transparent" : "bg-brand-500 hover:bg-brand-600 "}border border-blue-300 flex items-center justify-center transition`

  return (
    <div className="flex flex-1 w-full h-full gap-2 p-2 bg-blue-500 rounded-xl">
      {/* Div 15% */}
      <div className="w-[15%] h-full bg-transparent rounded-xl box-border flex flex-col gap-2">
        {/* Divs internas com alturas proporcionais */}
        <div className="h-[20%] w-full bg-white rounded-xl box-border flex items-center justify-center p-2">
          <Image
            src="/images/logo/logo_encanto_so_plus.png"
            alt="Logo"
            width={150} // largura controlada pelo estilo
            height={150} // altura controlada pelo estilo
          />
        </div>


        <div className="h-[12%] w-full bg-white rounded-xl box-border flex flex-col">
          {/* Header */}
          <div className="ml-2 mt-1 text-left text-md font-medium">
            Cachos
          </div>

          {/* Conteúdo principal */}
          <div className="flex-1 flex items-center justify-center text-3xl font-bold">
           {Number(states.cachos).toLocaleString("pt-BR", {
              minimumFractionDigits: 0,
              maximumFractionDigits: 0,
            })}
          </div>
        </div>

        <div className="h-[12%] w-full bg-white rounded-xl box-border flex flex-col">
          <div className="ml-2 mt-1 text-left text-md font-medium">
            Toneladas
          </div>
          <div className="flex-1 flex items-center justify-center text-3xl font-bold">
            {Number(states.toneladas).toLocaleString("pt-BR", {
              minimumFractionDigits: 1,
              maximumFractionDigits: 1,
            })}
          </div>
        </div>

        <div className="h-[12%] w-full bg-white rounded-xl box-border flex flex-col">
          <div className="ml-2 mt-1 text-left text-md font-medium">
            Qtde de Caixas
          </div>
          <div className="flex-1 flex items-center justify-center text-3xl font-bold">
            {Number(states.caixas).toLocaleString("pt-BR", {
              minimumFractionDigits: 0,
              maximumFractionDigits: 0,
            })}
          </div>
        </div>

        <div className="h-[12%] w-full bg-white rounded-xl box-border flex flex-col">
          <div className="ml-2 mt-1 text-left text-md font-medium">
            Peso da Caixa
          </div>
          <div className="flex-1 flex items-center justify-center text-3xl font-bold">
            {`${Number(states.pesocx).toFixed(2)}`}
          </div>
        </div>
        <div className="h-[12%] w-full bg-white rounded-xl box-border flex flex-col">
          <div className="ml-2 mt-1 text-left text-md font-medium">
            Média Cacho
          </div>
          <div className="flex-1 flex items-center justify-center text-3xl font-bold">
            {`${Number(states.params.mediacacho).toFixed(2)}`}
          </div>
        </div>
      </div>

      {/* Div 85% */}
      <div className="w-[88%] h-full bg-transparent rounded-xl border border-blue-500 box-border flex flex-col gap-2">
        {/* Duas divs internas empilhadas */}
        <div className="pl-1 pr-1 pb-1 flex-1 w-full bg-white rounded-xl border border-blue-500 box-border flex flex-col">
          {/* Header dividido */}
          <div className="w-full pl-2 pt-1 border-b border-blue-300 flex items-center justify-between">
            {/* Área dos títulos */}
            <div>
              <h2 className="text-xl font-semibold">Inventário de Cachos</h2>
              <p className="text-md text-gray-500 leading-snug">
                Acumulado de cachos por Área e Fita
              </p>
            </div>

            {/* Área para botões ou outros elementos */}
            <div className="flex items-center gap-2">
              <div className={`${classNameLoaderButton} w-[38px] h-[38px] flex items-center justify-center`}>
                <Tooltip
                  content={states.load ? "Carregando..." : "Atualizar"}
                  position="top"
                >
                  {states.load ? (
                    <div className="flex items-center justify-center w-full h-full">
                      <Loader sizeClassName="w-[50px] h-[50px]" />
                    </div>
                  ) : (
                    <Button
                      startIcon={<HiArrowPath color="#fff" size={22} />}
                      className="w-full h-full flex items-center justify-center bg-transparent hover:bg-transparent text-white"
                      onClick={async () => { await libs.loadInventario(true); }}
                    >
                      {""}
                    </Button>
                  )}
                </Tooltip>
              </div>
              <div className={`${classNameLoaderButton} w-[38px] h-[38px] flex items-center justify-center`}>
                <Tooltip
                  content={"Filtros"}
                  position="top"
                >
                  <Button
                    startIcon={<FaFilter color="#fff" size={18} />}
                    className="w-full h-full flex items-center justify-center bg-transparent hover:bg-transparent text-white"
                    onClick={() => { libs.openModal() }}
                  >
                    {""}
                  </Button>
                </Tooltip>
              </div>
            </div>

          </div>
          {/* Área dos gráficos */}
          <div className="flex-1 flex items-center overflow-hidden">

            <InventarioCachos/>
            <ModalFiltrosInventario />
          </div>

        </div>
      </div>
    </div>

  );

};

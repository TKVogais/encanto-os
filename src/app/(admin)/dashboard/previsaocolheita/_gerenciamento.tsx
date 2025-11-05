'use client'

import CorteCoracaoChart from "@/components/graficos/corte.coracao.chart";
import PrevistoRealizadoChart from "@/components/graficos/previsto.realizado";
import Button from "@/components/ui/button/Button";
import { Loader } from "@/components/ui/loader";
import { Tooltip } from "@/components/ui/tooltip";
import { usePrev } from "@/context/context.dashbord.prev";
import Image from "next/image";
import React from "react";
import { HiArrowPath } from "react-icons/hi2";

export default function GraphPage() {

  const { states, libs } = usePrev()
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
            Kg/Cacho
          </div>

          {/* Conteúdo principal */}
          <div className="flex-1 flex items-center justify-center text-4xl font-bold">
            {states.mediacachos}
          </div>
        </div>

        <div className="h-[12%] w-full bg-white rounded-xl box-border flex flex-col">
          <div className="ml-2 mt-1 text-left text-md font-medium">
            Meta 2025 (Ton)
          </div>
          <div className="flex-1 flex items-center justify-center text-4xl font-bold">
            {Number(states.meta).toLocaleString("pt-BR", {
              minimumFractionDigits: 0,
              maximumFractionDigits: 0,
            })}
          </div>
        </div>

        <div className="h-[12%] w-full bg-white rounded-xl box-border flex flex-col">
          <div className="ml-2 mt-1 text-left text-md font-medium">
            Tot. Previsto (Ton)
          </div>
          <div className="flex-1 flex items-center justify-center text-4xl font-bold">
            {Number(states.previsto).toLocaleString("pt-BR", {
              minimumFractionDigits: 1,
              maximumFractionDigits: 1,
            })}
          </div>
        </div>

        <div className="h-[12%] w-full bg-white rounded-xl box-border flex flex-col">
          <div className="ml-2 mt-1 text-left text-md font-medium">
            Evolução da Meta
          </div>
          <div className="flex-1 flex items-center justify-center text-4xl font-bold">
            {`${Number(states.percentmeta).toFixed(2)} %`}
          </div>
        </div>

        <div className="h-[12%] w-full bg-white rounded-xl box-border flex flex-col">
          <div className="ml-2 mt-1 text-left text-md font-medium">
            Ton. Colhido (Ton)
          </div>
          <div className="flex-1 flex items-center justify-center text-4xl font-bold">
            {Number(states.colhido).toLocaleString("pt-BR", {
              minimumFractionDigits: 1,
              maximumFractionDigits: 1,
            })}
          </div>
        </div>
        <div className="h-[12%] w-full bg-white rounded-xl box-border flex flex-col">
          <div className="ml-2 mt-1 text-left text-md font-medium">
            Prev. Trim. (TON)
          </div>
          <div className="flex-1 flex items-center justify-center text-4xl font-bold">
            {Number(states.prevTrim).toLocaleString("pt-BR", {
              minimumFractionDigits: 1,
              maximumFractionDigits: 1,
            })}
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
              <h2 className="text-xl font-semibold">Previsão Semanal</h2>
              <p className="text-sm text-gray-500 leading-snug">
                Variação percentual referente à semana anterior ao longo do período de 15 semanas.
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
                      onClick={async () => { await libs.loadPrevisao(true, "previsao"); }}
                    >
                      {""}
                    </Button>
                  )}
                </Tooltip>
              </div>
            </div>

          </div>
          {/* Área dos gráficos */}
          <div className="flex-1 w-full flex items-center justify-center">
            <CorteCoracaoChart mode="previsao" />
          </div>
        </div>

        <div className="pl-1 pr-1 pb-1 flex-1 w-full bg-white rounded-xl border border-blue-500 box-border flex flex-col">
          {/* Header dividido */}
          <div className="w-full pl-2 pt-1 border-b border-blue-300 flex items-center justify-between">
            {/* Área dos títulos */}
            <div>
              <h2 className="text-xl font-semibold">Previsto x Realizado</h2>
              <p className="text-sm text-gray-500 leading-snug">
                Variação Percentual (TON) entre o previsto e o realizado ao longo do período de 12 meses.
              </p>
            </div>

            {/* Área para botões ou outros elementos */}
            <div className="flex items-center gap-2 mr-2">
              <div className="flex items-center space-x-6">

                <div className="flex items-center space-x-2">
                  <div className="w-6 h-6 rounded-full bg-blue-300"></div>
                  <span className="text-gray-900 text-semibold">Previsto</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-6 h-6 rounded-full bg-blue-600"></div>
                  <span className="text-gray-900 text-semibold">Realizado</span>
                </div>
              </div>
            </div>
          </div>



          {/* Área dos gráficos */}
          <div className="flex-1 w-full flex items-center justify-center">
            <PrevistoRealizadoChart />
          </div>
        </div>

      </div>
    </div>

  );

};

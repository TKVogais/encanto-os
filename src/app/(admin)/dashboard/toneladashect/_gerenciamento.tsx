'use client'

import Button from "@/components/ui/button/Button";
import { Loader } from "@/components/ui/loader";
import { Tooltip } from "@/components/ui/tooltip";
import Image from "next/image";
import React from "react";
import { HiArrowPath } from "react-icons/hi2";
import ToneladasHectares from "@/components/graficos/ton.hectares";
import { useTonHect } from "@/context/context.dashbord.ton.hect";
import ButtonDropDown from "@/components/ui/button/ButtonDropDown";

export default function GraphPage() {
  const { states, libs } = useTonHect()

  const classNameLoaderButton = `w-10 h-10 rounded-full ${states.load ? "bg-transparent hover:bg-transparent" : "bg-brand-500 hover:bg-brand-600 "}border border-blue-300 flex items-center justify-center transition`

  return (
    <div className="flex flex-1 w-full h-full gap-2 p-2 bg-blue-500 rounded-xl">
      {/* Div 15% */}
      <div className="w-[16%] h-full bg-transparent rounded-xl box-border flex flex-col gap-2">
        {/* Divs internas com alturas proporcionais */}
        <div className="h-[20%] w-full bg-white rounded-xl box-border flex items-center justify-center p-2">
          <Image
            src="/images/logo/logo_encanto_so_plus.png"
            alt="Logo"
            width={150} // largura controlada pelo estilo
            height={150} // altura controlada pelo estilo
          />
        </div>


        <div className="h-[46%] w-full bg-white rounded-xl box-border flex flex-col">
          {/* Header */}
          <div className="ml-2 mt-1 text-left text-md font-medium">
            Legendas
          </div>

          <div className="flex-1 flex flex-col items-start justify-start gap-4 p-4">
            {/* Item 2 */}
            <div className="flex flex-col items-start space-y-1">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-full bg-red-600"></div>
                <span className="text-gray-900 font-extrabold text-md">Baixa</span>
              </div>
              <span className="text-gray-500 text-sm ml-8"> 0 a 39,9 Ton</span>
            </div>

            {/* Item 3 */}
            <div className="flex flex-col items-start space-y-1">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-full bg-yellow-400"></div>
                <span className="text-gray-900 font-extrabold text-md">Média</span>
              </div>
              <span className="text-gray-500 text-sm ml-8">40 a 49,9 Ton</span>
            </div>

            {/* Item 4 */}
            <div className="flex flex-col items-start space-y-1">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-full bg-green-600"></div>
                <span className="text-gray-900 font-extrabold text-md">Alta</span>
              </div>
              <span className="text-gray-500 text-sm ml-8">50 a 59,9 Ton</span>
            </div>

            {/* Item 5 */}
            <div className="flex flex-col items-start space-y-1">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-full bg-blue-600"></div>
                <span className="text-gray-900 font-extrabold text-md">Muito Alta</span>
              </div>
              <span className="text-gray-500 text-sm ml-8">Acima de 60 Ton</span>
            </div>
          </div>
        </div>


      </div>

      {/* Div 85% */}
      <div className="w-[84%] h-full bg-transparent rounded-xl border border-blue-500 box-border flex flex-col gap-2">
        {/* Duas divs internas empilhadas */}
        <div className="pl-1 pr-1 pb-1 flex-1 w-full bg-white rounded-xl border border-blue-500 box-border flex flex-col">
          {/* Header dividido */}
          <div className="w-full pl-2 pt-1 border-b border-blue-300 flex items-center justify-between">
            {/* Área dos títulos */}
            <div>
              <h2 className="text-xl font-semibold">Toneladas por Hectare</h2>
              <p className="text-md text-gray-500 leading-snug">
                Média dos quilogramas colhidos por hectare e por área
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
                      onClick={async () => { await libs.loadTonHect(true); }}
                    >
                      {""}
                    </Button>
                  )}
                </Tooltip>
              </div>
              <div className={`${classNameLoaderButton} w-[38px] h-[38px] flex items-center justify-center`}>
                <ButtonDropDown />
              </div>
            </div>

          </div>
          {/* Área dos gráficos */}
          <div className="flex-1 flex items-center overflow-hidden">

            <ToneladasHectares />
          </div>

        </div>
      </div>
    </div>

  );

};

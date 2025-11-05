// src/service/cortecoracoes.service.ts
import api from "@/lib/api";
import { CorteCoracao, Previsao } from "@/types/types.corte.coracao";

export const createUpdateCortes = async (mode: "create" | "update", corte: CorteCoracao, previsao: Previsao) => {
  const verb: "post" | "put" = mode === "create" ? "post" : "put";
  const url = `/cortecoracoes/${mode}`;

  const cortePrevisao = {
    ...(mode === "update" ? { idcortecoracao: corte.idcortecoracao } : {}),
    datacorte: corte.datacorte,
    idarea: corte.area?.idarea,
    idfita: corte.fita?.idfita,
    coracoes: corte.coracoes,
    semanacorte: corte.semana,
    anocorte: corte.ano,
    anoprevisao: previsao.ano,
    semanaprevisao: previsao.semana,
    previsao: previsao.previsao
  }

  try {
    const { data } = await api[verb](url, cortePrevisao);
    return data;
  } catch (error) {
    console.error(error);
    return { status: 500, message: `Falha ao ${mode === "create" ? "criar" : "atualizar"} o corte!` };
  }
}

export const findAllCortes = async () => {
  try {
    const { data } = await api.get("/cortecoracoes/list");
    return data;
  } catch (error) {
    console.error(error);
    return [];
  }
}

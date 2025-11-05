import api from "@/lib/api";
import { Colheita } from "@/types/types.colheita";

export const createUpdateColheitas = async (mode: "create" | "update", colheita: Colheita) => {
  const verb: "post" | "put" = mode === "create" ? "post" : "put";
  const url = `/colheitas/${mode}`;
  const { area, ...withColheita } = colheita;
  const dados = { ...withColheita, idarea: area?.idarea };
  try {
    const { data } = await api[verb](url, dados);

    return data;
  } catch {
    return {
      status: 500,
      message: `Falha ao ${mode === "create" ? "criar" : "atualizar"} a colheita!`,
    };
  }
};

export const findAllColheitas = async () => {
  try {
    const { data } = await api.get("/colheitas/list");
    return data;
  } catch {
    return [];
  }
};


export const findAllMediasColheitas = async () => {
  try {
    const { data } = await api.get("/colheitas/listmediascolheitas");
    return data
  } catch {
    return [];
  }
}
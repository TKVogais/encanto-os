import api from "@/lib/api"
import { Fita } from "@/types/types.fitas"

export const findAllFitas = async (): Promise<Fita[]> => {
  try {
    const { data } = await api.get("/fitas/list")
    return data
  } catch {
    return []
  }
}

export const createUpdateFitas = async (mode: "create" | "update", fita: Fita) => {
  try {
    const verb: "post" | "put" = mode === "create" ? "post" : "put"
    const url = `/fitas/${mode}`
    const { data } = await api[verb](url, fita)
    return data
  } catch {
    return { status: 500, message: `Falha ao ${mode === "create" ? "criar" : "atualizar"} a fita!` }
  }
}

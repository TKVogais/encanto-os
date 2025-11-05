import api from "@/lib/api"
import { MediaArea } from "@/types/types.mediasareas"

export const createUpdateMediaAreas = async (
  mode: "create" | "update",
  mediaArea: MediaArea
) => {
  const verb: "post" | "put" = mode === "create" ? "post" : "put"
  const url = `/mediasareas/${mode}`
  const { area, ...withMedia } = mediaArea
  const dados = {
    ...withMedia,
    idarea: area.idarea, // Relacionamento com Área
  }

  try {
    const { data } = await api[verb](url, dados)
    return data
  } catch {
    return {
      status: 500,
      message: `Falha ao ${mode === "create" ? "criar" : "atualizar"} a média área!`,
    }
  }
}

export const findAllMediaAreas = async () => {
  try {
    const { data } = await api.get("/mediasareas/list")
    return data
  } catch {
    return []
  }
}

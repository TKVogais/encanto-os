import api from "@/lib/api"
import { Area } from "@/types/types.areas"

export const createUpdateAreas = async (mode: "create" | "update", area: Area) => {
    const verb: "post" | "put" = mode === "create" ? "post" : "put"
    const url = `/areas/${mode}`
    const { lote, ...withArea } = area
    const dados = {...withArea, idlote: lote.idlote}
    try {
        const { data } = await api[verb](url, dados)
        return data
    } catch  {
        return {
            status: 500,
            message: `Falha ao ${mode == "create" ? "criar" : "atualizar"} a área!`
        }
    }
}

export const findAllAreas = async () => {
    try {
        const { data } = await api.get("/areas/list")
        return data
    } catch {
        return []
    }
}
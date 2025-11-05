import { Lote } from "@/entities/lotes"
import api from "@/lib/api"

export const createUpdateLotes = async (mode: "create" | "update", lote: Lote) => {
    const verb: "post" | "put" = mode === "create" ? "post" : "put"
    const url = `/lotes/${mode}`
    
    try {
        const { data } = await api[verb](url, lote)
        return data
    } catch (error) {
        console.log(error)
        return {
            status: 500,
            message: `Falha ao ${mode == "create" ? "criar" : "atualizar"} o lote!`
        }
    }
}

export const findAllLotes = async () => {
    try {
        const { data } = await api.get("/lotes/list")
        return data
    } catch {
        return []
    }
}
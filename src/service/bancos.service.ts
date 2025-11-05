import { Banco } from "@/entities/banco"
import api from "@/lib/api"

export const createUpdateBancos = async (mode: "create" | "update", banco: Banco) => {
    const verb: "post" | "put" = mode === "create" ? "post" : "put"
    const url = `/bancos/${mode}`
    try {
        const { data } = await api[verb](url, banco)
        return data
    } catch{
        return {
            status: 500,
            message: `Falha ao ${mode == "create" ? "criar" : "atualizar"} o banco!`
        }
    }
}

export const findAllBancos = async () => {
    try {
        const { data } = await api.get("/bancos/list")
        return data
    } catch {
        return []
    }
}
import api from "@/lib/api"
import { Permissao } from "@/types/types.permissoes"

export const createUpdatePermissoes = async (mode: "create" | "update", permissao: Permissao) => {
    const verb: "post" | "put" = mode === "create" ? "post" : "put"
    const url = `/permissoes/${mode}`
    try {
        const { data } = await api[verb](url, permissao)
        return data
    } catch {
        return {
            status: 500,
            message: `Falha ao ${mode == "create" ? "criar" : "atualizar"} a permissão!`
        }
    }
}

export const findAllPermissoes = async () => {
    try {
        const { data } = await api.get("/permissoes/list")
        return data
    } catch {
        return []
    }
}
import api from "@/lib/api"
import { Person } from "@/types/types.person"

export const createUpdatePessoas= async (mode: "create" | "update", pessoa: Person) => {
    const verb: "post" | "put" = mode === "create" ? "post" : "put"
    const url = `/pessoas/${mode}`
    try {
        const { data } = await api[verb](url, pessoa)
        return data
    } catch {
        return {
            status: 500,
            message: `Falha ao ${mode == "create" ? "criar" : "atualizar"} a pessoa!`
        }
    }
}

export const findAllPessoas = async () => {
    try {
        const { data } = await api.get("/pessoas/list")
        return data
    } catch {
        return []
    }
}
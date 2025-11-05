import api from "@/lib/api"

export const findAllInvent = async () => {
    try {
        const { data } = await api.get("/inventariocachos/list")
        return data
    } catch {
        return []
    }
}
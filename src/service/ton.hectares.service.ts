import api from "@/lib/api"

export const findAllTonHect = async () => {
    try {
        const { data } = await api.get("/colheitas/listcolheitashect")
        return data
    } catch {
        return []
    }
}
import api from "@/lib/api"

export const findAllPrev = async () => {
    try {
        const { data } = await api.get("/resumoprevisaos/list")
        return data
    } catch {
        return []
    }
}
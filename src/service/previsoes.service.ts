import api from "@/lib/api"

export const findAllPrevisoes = async () => {
    try {
        const { data } = await api.get("/previsaocolheitas/previsaodashboard")
        return data
    } catch {
        return []
    }
}
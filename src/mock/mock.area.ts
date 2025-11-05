import { delay } from "@/lib/delay"

export const createUpdateAreaMocked = async () => {
    await delay()
    const probabilty = Math.random() * 100
    if (probabilty >= 70) {
        return {
            message: "A área já está cadastrada!",
            status: 400
        }
    }
    if (probabilty >= 30 && probabilty < 70) {
        return {
            message: "Área cadastrada com sucesso!",
            status: 200
        }
    } else {
        return {
            message: "Falha ao cadastrar ao cadastrar a área!",
            status: 500
        }
    }
}
import { delay } from "@/lib/delay"

export const createUpdatePersonMocked = async () => {
    await delay()
    const probabilty = Math.random() * 100
    if (probabilty >= 70) {
        return {
            message: "A pessoa já está cadastrada!",
            status: 400
        }
    }
    if (probabilty >= 30 && probabilty < 70) {
        return {
            message: "Pessoa cadastrada com sucesso!",
            status: 200
        }
    } else {
        return {
            message: "Falha ao cadastrar ao cadastrar a pessoa!",
            status: 500
        }
    }
}
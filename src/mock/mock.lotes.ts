import { delay } from "@/lib/delay"

export const createUpdateLoteMocked = async () => {
    await delay()
    const probabilty = Math.random() * 100
    if (probabilty >= 70) {
        return {
            message: "O lote já está cadastrado!",
            status: 400
        }
    }
    if (probabilty >= 30 && probabilty < 70) {
        return {
            message: "Lote cadastrado com sucesso!",
            status: 200
        }
    } else {
        return {
            message: "Falha ao cadastrar ao cadastrar o lote!",
            status: 500
        }
    }
}
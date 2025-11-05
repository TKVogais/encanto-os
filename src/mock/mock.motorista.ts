import { delay } from "@/lib/delay"

export const createUpdateMotoristaMocked = async () => {
    await delay()
    const probabilty = Math.random() * 100
    if (probabilty >= 70) {
        return {
            message: "O motorista já está cadastrado!",
            status: 400
        }
    }
    if (probabilty >= 30 && probabilty < 70) {
        return {
            message: "Motorista cadastrado com sucesso!",
            status: 200
        }
    } else {
        return {
            message: "Falha ao cadastrar ao cadastrar o motorista!",
            status: 500
        }
    }
}
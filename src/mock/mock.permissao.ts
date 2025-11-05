import { delay } from "@/lib/delay"

export const createUpdatePermissaoMocked = async () => {
    await delay()
    const probabilty = Math.random() * 100
    if (probabilty >= 70) {
        return {
            message: "A permissaão já está cadastrada!",
            status: 400
        }
    }
    if (probabilty >= 30 && probabilty < 70) {
        return {
            message: "Permissão cadastrada com sucesso!",
            status: 200
        }
    } else {
        return {
            message: "Falha ao cadastrar a permissão!",
            status: 500
        }
    }
}
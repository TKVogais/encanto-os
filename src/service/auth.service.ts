import { AuthDto, ResAuthDto } from "@/dtos/auth"
import api from "@/lib/api"

export const login = async (auhtDto: AuthDto): Promise<ResAuthDto> => {
    try {
        const { data } = await api.post("/auths/login", auhtDto)
        return data
    } catch {
        return {
            message: "Falha ao realizar o login",
            status: 500
        }
    }
}
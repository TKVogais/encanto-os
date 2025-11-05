import { ResponseDefaultApi } from "./response.default.api"

export interface AuthDto {
    usuario: string
    senha: string
}

export interface ResAuthDto extends ResponseDefaultApi {
    idusuario?: number
    usuario?: string
    token?: string
    permissoes?: []
}
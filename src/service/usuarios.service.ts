import api from "@/lib/api"
import { Permissao } from "@/types/types.permissoes"
import { Usuario } from "@/types/types.users"

interface creatUpdateUsuarios {
    mode: "create" | "update",
    usuario: Partial<Usuario>
}

export const createUpdateUsuarios = async ({ mode, usuario }: creatUpdateUsuarios) => {
    const verb: "post" | "put" = mode === "create" ? "post" : "put";
    const url = `/usuarios/${mode}`;
    const alterarSenha = usuario.senha ? usuario.senha.length >= 8 : false;

    try {
        const { pessoa, ...withUsario } = usuario;

        if (!pessoa) {
            throw new Error("Informe uma pessoa!");
        }

        const dados = { ...withUsario, idpessoa: pessoa.idpessoa, alterarSenha };
        const { data } = await api[verb](url, dados);
        return data;
    } catch {
        return {
            status: 500,
            message: `Falha ao ${mode === "create" ? "criar" : "atualizar"} o usuário!`,
        };
    }
};

export const findAllUsuarios = async () => {
    try {
        const { data } = await api.get("/usuarios/list")
        return data
    } catch {
        return []
    }
}

export const updatePermissoes = async (permissoes: Permissao[], idusuario: number) => {


    try {
        const permissoesParaBulkCreate = permissoes.map(p => ({
            idpermissao: p.idpermissao,
            idusuario: idusuario
        }));

        const dados = {
            permissoes: permissoesParaBulkCreate,
            idusuario
        }

        const { data } = await api.put("/usuarios/updatepermissoes", dados)
        return data
    } catch {
        return {
            message: "Não foi possível atualizar as permissões",
            status: 500
        }
    }
}
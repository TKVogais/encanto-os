"use client";
import React, { useEffect } from "react";
import Image from "next/image";
import { useUsuarios } from "@/context/context.users";
import { usePermissoes } from "@/context/context.permissoes";
import { Permissao } from "@/types/types.permissoes";
import { FaPlus, FaTrash } from "react-icons/fa";
import Button from "@/components/ui/button/Button";
import Badge from "@/components/ui/badge/Badge";

export default function UserProfileWithPermissions() {
  const { states: statesUsuarios, libs: libsUsuarios } = useUsuarios();
  const { states: statesPermissoes, libs: libsPermissoes } = usePermissoes();
  const { usuarioSelecionado, usuario } = statesUsuarios;
  const { permissoes } = statesPermissoes;

  

  useEffect(() => {
    const loadPermissoes = async () => {
    await libsPermissoes.loadPermissoes(false);
  };
    loadPermissoes();
    
  }, []);

  if (!usuarioSelecionado) {
    return (
      <div className="p-6 text-center text-gray-500">
        Nenhum usuário selecionado
      </div>
    );
  }

  const hasPermissao = (id: number) =>
    usuario.permissoes.some((p) => p.idpermissao === id);

  const togglePermissao = (permissao: Permissao) => {
    const updatedPerms = hasPermissao(permissao.idpermissao)
      ? usuario.permissoes.filter((p) => p.idpermissao !== permissao.idpermissao)
      : [...usuario.permissoes, permissao];

    libsUsuarios.updateUsuario("permissoes", updatedPerms);
  };

  return (
    <div className="flex h-full gap-6">
      {/* Perfil do usuário */}
      <div className="w-[350px] bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 overflow-hidden">
        <div className="relative h-40 dark:bg-gray-800"></div>

        {/* Foto do usuário */}
        <div className="flex justify-center -mt-20">
          <div className="w-36 h-36 rounded-full border-4 border-white dark:border-gray-900 overflow-hidden shadow-md">
            <Image
              src={usuarioSelecionado.pessoa.urlimage}
              width={180}
              height={180}
              alt="Profile"
            />
          </div>
        </div>

        {/* Nome e Cargo */}
        <div className="text-center px-3 mt-4">
          <h2 className="text-2xl font-semibold text-gray-800 dark:text-white">
            {usuarioSelecionado.usuario}
          </h2>
          <h2 className="text-xl font-semibold text-gray-800 dark:text-white">
            {`${usuarioSelecionado.pessoa.name} ${usuarioSelecionado.pessoa.sobrenome}`}
          </h2>
          <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">
            {usuarioSelecionado.tipousuario}
          </p>
          <Badge color={usuarioSelecionado.status === "Ativo" ? "success" : "error"}>
            {usuarioSelecionado.status === "Ativo" ? "ATIVO" : "DESATIVADO"}
          </Badge>
        </div>

        {/* Estatísticas menores */}
        <div className="flex justify-center text-center mt-10 border-t border-gray-200 dark:border-gray-700 py-2">
          <p className="text-gray-500 dark:text-gray-400 text-sm">
            {`Permissões Ativas: ${usuarioSelecionado.permissoes.length}`}
          </p>
        </div>
      </div>

      {/* Tabela de permissões */}
      <div className="flex-1 min-w-[550px] p-5 border border-gray-200 rounded-2xl dark:border-gray-800 bg-white dark:bg-gray-900">
        <div className="overflow-hidden rounded-lg">
          <table className="w-full table-auto border-collapse">
            {/* Cabeçalho fixo */}
            <thead className="block">
              <tr className="flex w-full border-b border-gray-200 dark:border-white/[0.05]">
                <th className="w-2/6 text-left text-sm text-gray-500 dark:text-gray-400 py-2 px-2">
                  Permissão
                </th>
                <th className="w-2/6 text-left text-sm text-gray-500 dark:text-gray-400 py-2 px-2">
                  Descrição
                </th>
                <th className="w-2/6 text-center text-sm text-gray-500 dark:text-gray-400 py-2 px-2">
                  Ação
                </th>
              </tr>
            </thead>

            {/* Corpo com scroll */}
            <tbody className="block max-h-[400px] overflow-auto divide-y divide-gray-100 dark:divide-white/[0.05]">
              {permissoes.map((perm) => {
                const temPermissao = hasPermissao(perm.idpermissao);
                return (
                  <tr key={perm.idpermissao} className="flex w-full">
                    <td className="w-2/6 py-2 px-2 text-sm text-gray-800 dark:text-gray-200">
                      {perm.permissao}
                    </td>
                    <td className="w-2/6 py-2 px-2 text-sm text-gray-500 dark:text-gray-400">
                      {perm.descricao}
                    </td>
                    <td className="w-2/6 py-2 px-2 text-center">
                      <Button
                        variant={temPermissao ? "red" : "primary"}
                        onClick={() => togglePermissao(perm)}
                        startIcon={temPermissao ? <FaTrash /> : <FaPlus />}
                        className="w-32"
                      >
                        {temPermissao ? "Remover" : "Adicionar"}
                      </Button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

}

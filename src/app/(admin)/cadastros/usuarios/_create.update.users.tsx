import { JSX, useEffect } from "react"
import { Modal } from "@/components/ui/modal"
import Label from "@/components/form/Label"
import Input from "@/components/form/input/InputField"
import Button from "@/components/ui/button/Button"
import Alert from "@/components/ui/alert/Alert"
import { FaCheck, FaPlus, FaTimes } from "react-icons/fa"
import { usePerson } from "@/context/context.person"
import InputDropdown from "@/components/ui/dropdown/InputDropdown"
import { useUsuarios } from "@/context/context.users"
import { tiposusuarios } from "@/lib/tiposusuarios"
import InputDropdownPessoas from "@/components/ui/dropdown/InputDropdownPessoas"
import { ContentModalPessoas } from "../pessoas/_modal.content"
import { setupUsuario } from "@/setups/setup.states.usuarios"

export function ModalCreateUpdateUsers(): JSX.Element {

  const { states: statesPerson, libs: libsPerson } = usePerson()
  const { states: statesUsers, libs: libsUsers } = useUsuarios()
  const { mode, load } = statesPerson

  useEffect(() => {
    const loadData = async () => {
      await libsPerson.loadPessoas(false)
    }
    loadData()
  }, [])


  const handleCloseAndReset = (): void => {
    libsUsers.updateStates({
      usuario: setupUsuario,
      usuarioSelecionado: setupUsuario,
      mode: "create"
    })
    libsUsers.closeModal()
  }

  return (
    <Modal isOpen={statesUsers.isOpen} onClose={libsUsers.closeModal} showCloseButton={false}>
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
        <div className="relative flex h-[90vh] w-full max-w-[700px] flex-col overflow-hidden rounded-3xl bg-white dark:bg-gray-900">
          <div className="px-6 py-5 border-b border-gray-200 dark:border-white/10">
            <div className="flex items-center justify-between">
              <h4 className="text-2xl font-semibold text-gray-800 dark:text-white/90">
                {statesUsers.mode === "create"
                  ? statesUsers.load ? "Cadastrando o novo usuário..." : "Cadastrar Usuário"
                  : "Atualizar dados do usuário."}
              </h4>
              <div className="h-[40px] flex items-center mt-2">
                {statesUsers.load ? (
                  <div className="w-7 h-7 border-[3px] border-t-transparent border-gray-500 dark:border-white/30 rounded-full animate-spin" />
                ) : (
                  (statesUsers.message &&
                    <Alert
                      variant={libsUsers.statusForVariant(statesUsers.status)}
                      title={statesUsers.message}
                      message=""
                      showLink={false}
                      linkHref="/"
                      linkText="Learn more"
                    />)
                )}
              </div>
            </div>
            <p className="text-[16px] text-gray-500 dark:text-gray-400">
              {load
                ? "Aguarde alguns instantes..."
                : mode === "create"
                  ? "Preencha todos os campos abaixo."
                  : "Atualize os campos desejados"}
            </p>
          </div>

          <form className="flex-1 overflow-y-auto px-6 py-4">
            <div>
              {String(statesUsers.usuario.senha)}

            </div>
            <div>
              {String(statesUsers.usuarioSelecionado.senha)}
            </div>
            <div className="mb-4">
              <div className="grid grid-cols-1 gap-x-6 gap-y-5 lg:grid-cols-2">
                <div>
                  <Label>Usuário</Label>
                  <Input
                    name="usercreateuo"
                    type="text"
                    autoComplete="new-username" // evita auto-preenchimento
                    value={statesUsers.usuario.usuario}
                    onChange={(e) => libsUsers.updateUsuario("usuario", e.target.value)}
                  />
                </div>

                <div>
                  <Label>Senha</Label>
                  <Input
                    name="passcreateup"
                    type="password"
                    autoComplete="new-password" // evita auto-preenchimento
                    value={statesUsers.usuario.senha ?? ""}
                    onChange={(e) => libsUsers.updateUsuario("senha", e.target.value)}
                  />
                </div>

                <div>
                  <Label>Status</Label>
                  <InputDropdown
                    value={statesUsers.usuario.status}
                    onSelect={(val) => libsUsers.updateUsuario("status", val)}
                    options={["Ativo", "Desativado"]}
                  />
                </div>

                <div>
                  <Label>Tipo de Usuário</Label>
                  <InputDropdown
                    value={statesUsers.usuario.tipousuario}
                    onSelect={(val) => libsUsers.updateUsuario("tipousuario", val)}
                    options={tiposusuarios}
                  />
                </div>

                {!statesUsers.adicionarPessoa && (
                  <div>
                    <Label>Vincular Pessoa</Label>
                    <InputDropdownPessoas
                      value={statesUsers.usuario.pessoa}
                      onSelect={(val) => libsUsers.updateUsuario("pessoa", val)}
                      options={statesPerson.persons}
                    />
                  </div>
                )}

                {/* <div className="col-span-2">
                  <label htmlFor="cadastrar-dados-bancarios" className="flex items-center gap-2">
                    <Checkbox
                      checked={statesUsers.adicionarPessoa}
                      onChange={() => { }}
                    />
                    <span className="text-sm">Cadastrar uma nova pessoa?</span>
                  </label>
                </div> */}

                {statesUsers.adicionarPessoa && <ContentModalPessoas />}
              </div>

            </div>
          </form>
          <div className="flex items-center justify-end gap-3 border-t border-gray-200 px-6 py-4 dark:border-white/10">
            <Button
              startIcon={<FaTimes size={14} />}
              size="sm"
              variant="outline"
              onClick={handleCloseAndReset}
            >
              Fechar
            </Button>

            {statesUsers.mode === "create" && libsUsers.validarUsuario() && (
              <Button
                startIcon={<FaPlus size={14} className="text-white" />}
                size="sm"
                disabled={statesUsers.load} // já evita clique duplo
                onClick={() => libsUsers.createUpdateUsuario("create", handleCloseAndReset)}
              >
                Cadastrar
              </Button>
            )}

            {statesUsers.mode === "update" &&
              libsUsers.compararUsuarios() && (
                <Button
                  startIcon={<FaCheck size={14} className="text-white" />}
                  variant="green"
                  size="sm"
                  onClick={() => {
                    if (!statesUsers.load) libsUsers.createUpdateUsuario("update", handleCloseAndReset)
                  }}
                >
                  Salvar Alterações
                </Button>
              )
            }
          </div>
        </div>
      </div>
    </Modal>
  )
}

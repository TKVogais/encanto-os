'use client'

import { JSX } from "react"
import { Modal } from "@/components/ui/modal"
import Label from "@/components/form/Label"
import Input from "@/components/form/input/InputField"
import Button from "@/components/ui/button/Button"
import Alert from "@/components/ui/alert/Alert"
import { FaCheck, FaPlus, FaTimes } from "react-icons/fa"
import { useVeiculos } from "@/context/context.veiculos"
import { setupVeiculo } from "@/setups/setup.states.veiculos"
import InputDropdownPessoas from "@/components/ui/dropdown/InputDropdownPessoas"
import { usePerson } from "@/context/context.person"
import Checkbox from "@/components/form/input/Checkbox"
import { setupPerson } from "@/setups/setup.states.person"
import { ContentModalPessoas } from "../pessoas/_modal.content"

export interface ModalProps {
  isOpen: boolean
  closeModal: () => void
}

export function ModalCriarEditarVeiculos({ isOpen, closeModal }: ModalProps): JSX.Element {
  const { libs, states } = useVeiculos()
  const { states: statesPerson } = usePerson()
  const { mode, load, message } = states

  const fecharResetarModal = (): void => {
    libs.updateStates({
      veiculoSelecionado: setupVeiculo,
      veiculo: setupVeiculo,
      mode: "create",
    })
    closeModal()
  }

  const cadastrarPessoa = () => {
    libs.updateState("adicionarPessoa", !states.adicionarPessoa)
    libs.updateVeiculo("proprietario", setupPerson)
  }

  return (
    <Modal isOpen={isOpen} onClose={closeModal} showCloseButton={false}>
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
        <div className="relative flex h-[90vh] w-full max-w-[700px] flex-col overflow-hidden rounded-3xl bg-white dark:bg-gray-900">
          {/* HEADER */}
          <div className="px-6 py-5 border-b border-gray-200 dark:border-white/10">
            <div className="flex items-center justify-between">
              <h4 className="text-2xl font-semibold text-gray-800 dark:text-white/90">
                {mode === "create"
                  ? load
                    ? "Cadastrando o novo veículo..."
                    : "Cadastrar Veículo"
                  : "Atualizar dados do veículo."}
              </h4>
              <div className="h-[40px] flex items-center mt-2">
                {load ? (
                  <div className="w-7 h-7 border-[3px] border-t-transparent border-gray-500 dark:border-white/30 rounded-full animate-spin" />
                ) : (
                  message && (
                    <Alert
                      variant={libs.statusForVariant(states.status)}
                      title={states.message}
                      message=""
                      showLink={false}
                      linkHref="/"
                      linkText="Learn more"
                    />
                  )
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

          {/* FORMULÁRIO */}
          <form className="flex-1 overflow-y-auto px-6 py-4">
            <div className="mb-4 grid grid-cols-1 gap-x-6 gap-y-5 lg:grid-cols-2">
              <div>
                <Label>Descrição</Label>
                <Input
                  name="descricao"
                  type="text"
                  value={states.veiculo.descricao}
                  onChange={(e) => libs.updateVeiculo("descricao", e.target.value)}
                />
              </div>
              <div>
                <Label>Placa</Label>
                <Input
                  name="placa"
                  type="text"
                  value={states.veiculo.placa}
                  onChange={(e) => libs.updateVeiculo("placa", e.target.value)}
                />
              </div>
              <div>
                <Label>Ano de Fabricação</Label>
                <Input
                  name="anofabric"
                  type="text"
                  value={states.veiculo.anofabric}
                  onChange={(e) => libs.updateVeiculo("anofabric", Number(e.target.value))}
                />
              </div>
              <div>
                <Label>Tara</Label>
                <Input
                  name="tara"
                  type="text"
                  value={states.veiculo.tara}
                  onChange={(e) => libs.updateVeiculo("tara", e.target.value)}
                />
              </div>
              <div>
                <Label>Capacidade</Label>
                <Input
                  name="capacidade"
                  type="text"
                  value={states.veiculo.capacidade}
                  onChange={(e) => libs.updateVeiculo("capacidade", e.target.value)}
                />
              </div>
              <div>
                <Label>Marca</Label>
                <Input
                  name="marca"
                  type="text"
                  value={states.veiculo.marca}
                  onChange={(e) => libs.updateVeiculo("marca", e.target.value)}
                />
              </div>
              <div>
                <Label>Renavam</Label>
                <Input
                  name="renavam"
                  type="text"
                  value={states.veiculo.renavam}
                  onChange={(e) => libs.updateVeiculo("renavam", e.target.value)}
                />
              </div>
              <div>
                <Label>RNTRC</Label>
                <Input
                  name="rntrc"
                  type="text"
                  value={states.veiculo.rntrc}
                  onChange={(e) => libs.updateVeiculo("rntrc", e.target.value)}
                />
              </div>
              <div>
                <Label>Tipo Carroceria</Label>
                <Input
                  name="tipocarroceria"
                  type="text"
                  value={states.veiculo.tipocarroceria}
                  onChange={(e) => libs.updateVeiculo("tipocarroceria", e.target.value)}
                />
              </div>
              <div>
                <Label>Tipo Rodado</Label>
                <Input
                  name="tiporodado"
                  type="text"
                  value={states.veiculo.tiporodado}
                  onChange={(e) => libs.updateVeiculo("tiporodado", e.target.value)}
                />
              </div>

              {!states.adicionarPessoa && (
                <div className="col-span-2">
                  <Label>Vincular Proprietário</Label>
                  <InputDropdownPessoas
                    value={states.veiculo.proprietario}
                    onSelect={(val) => libs.updateVeiculo("proprietario", val)}
                    options={statesPerson.persons}
                  />
                </div>
              )}

              <div className="col-span-2">
                <label htmlFor="cadastrar-dados-bancarios" className="flex items-center gap-2">
                  <Checkbox checked={states.adicionarPessoa} onChange={cadastrarPessoa} />
                  <span className="text-sm">Cadastrar uma nova pessoa?</span>
                </label>
              </div>

              {states.adicionarPessoa && <ContentModalPessoas />}
            </div>
          </form>

          {/* FOOTER */}
          <div className="flex items-center justify-end gap-3 border-t border-gray-200 px-6 py-4 dark:border-white/10">
            <Button
              startIcon={<FaTimes size={14} />}
              size="sm"
              variant="outline"
              onClick={fecharResetarModal}
            >
              Fechar
            </Button>

            {mode === "create" ? (
              libs.validarVeiculo() && (
                <Button
                  startIcon={<FaPlus size={14} className="text-white" />}
                  size="sm"
                  onClick={() => {
                    if (!load) libs.createUpdateVeiculo("create", fecharResetarModal)
                  }}
                >
                  Cadastrar
                </Button>
              )
            ) : (
              !libs.compararVeiculo() && (
                <Button
                  startIcon={<FaCheck size={14} className="text-white" />}
                  variant="green"
                  size="sm"
                  onClick={() => {
                    if (!load) libs.createUpdateVeiculo("update", fecharResetarModal)
                  }}
                >
                  Salvar Alterações
                </Button>
              )
            )}
          </div>
        </div>
      </div>
    </Modal>
  )
}

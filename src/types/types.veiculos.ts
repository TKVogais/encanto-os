import { Person } from "./types.person";

export interface Veiculo {
    idveiculo: number,
    placa: string,
    proprietario: Person
    descricao: string
    anofabric: number
    rntrc: string
    tipocarroceria: string,
    tiporodado: string,
    capacidade: string,
    tara: string,
    marca: string
    renavam: string
}

export interface StatesVeiculosContext {
    mode: string,
    load: boolean,
    message: string,
    veiculo: Veiculo,
    veiculoSelecionado: Veiculo,
    veiculos: Veiculo[],
    status: number,
    adicionarPessoa: boolean
}

export interface LibsVeiculosContext {
    updateState: <K extends keyof StatesVeiculosContext>(key: K, value: StatesVeiculosContext[K]) => void
    updateStates: (values: Partial<StatesVeiculosContext>) => void
    updateVeiculo: <K extends keyof Veiculo>(key: K, value: Veiculo[K]) => void;
    createUpdateVeiculo: (mode: "create" | "update", closeModal?: () => void) => void;
    statusForVariant: (status: number) => "success" | "warning" | "error" | "info"
    validarVeiculo: () => boolean
    compararVeiculo: () => boolean
}

export interface PropsVeiculoContext {
    states: StatesVeiculosContext
    libs: LibsVeiculosContext
}
export interface ApiResumo {
    idresumo: number;
    coracoes: string;
    previsao: string;
    semanaprev: number;
    mes: number;
    anoprev: number;
    anocorte: number;
    semanacorte: number;
    idfita: number;
    fita: {
        idfita: number;
        fita: string;
        hex: string;
    };
};

export interface SemanaData {
    semana: number;
    valor: number;
    variacao: number;
    cor: string
}



export interface SemanaDataPR {
    mes: string;
    valores: { previsto: number; realizado: number };
    variacao: number;
}

export interface AnoDataPR {
    ano: number;
    semanas: SemanaDataPR[];
}

export interface AnoData {
    ano: number;
    semanas: SemanaData[];
}

export interface PrevisaoRealizadoEntry {
    /** O ano de referência. */
    ano: number;

    /** * Array de dados mensais ordenados (anteriormente 'SemanaDataPR').
     * Cada objeto representa a agregação dos dados de um mês.
     */
    semanas: SemanaDataPR[]
}
export interface TodasSemanas extends SemanaDataPR {
  ano: number;
}

export interface StatesPrevContext {
    mode: "create" | "update",
    load: boolean,
    message: string,
    data: AnoData[]
    isOpen: boolean
    status: number,
    meta: number
    previsto: number,
    colhido: number,
    percentmeta: number,
    mediacachos: number,
    prevTrim: number,
    cachoscortados: number,
    cachoscolhidos: number,
    coracoes: CorteCoracaoSemanal[],
    coracoesFiltered: CorteCoracaoSemanal[],
    filtroSemana: number,
    dataprevrealizado: PrevisaoRealizadoEntry[]
}

export interface CorteCoracaoSemanal {
    semanaprev: number
    semanacorte: number,
    hex: string,
    area: string,
    coracoes: number
}

export interface Params {
    idparam: number,
    ano: number,
    meta: number,
    percenmeta: number,
    colhido: number,
    previsto: number,
    mediacacho: number,
    coracoescorte: number,
    cachoscolhidos: number
}

export interface Previsao {
    idresumo: number;
    coracoes: string;
    previsao: string;
    semanaprev: number;
    mes: number;
    anoprev: number;
    anocorte: number;
    semanacorte: number;
    idfita: number;
    fita: {
        idfita: number;
        fita: string;
        hex: string;
    };
}

export interface Colhidos {
    idresumo: number;
    mes: number;
    ano: number;
    cachos: number;       // se quiser tratar como número, pode ser number
    kgcolhidos: number;   // idem
    media: number;        // idem
    idarea: number;
    area: {
        idarea: number;
        idlote: number;
        hect: number;
        hectplant: number;
        plantas: number;
        area: string;
    };
}

export interface Previsto {
    idresumo: number;
    coracoes: number;      // quantidade de corações
    previsao: number;      // quantidade prevista em kg
    semanaprev: number;    // semana prevista
    mes: number;           // mês (1-12)
    anoprev: number;       // ano da previsão
    anocorte: number;      // ano do corte/colheita
    semanacorte: number;   // semana do corte/colheita
    idfita: number;        // id da fita/lote
    fita: {
        idfita: number;
        fita: string;      // nome da fita
        hex: string;       // cor em hexadecimal
    };
}

export interface Realizado {
    idresumo: number;
    mes: number;           // mês da colheita (1-12)
    ano: number;           // ano da colheita
    cachos: number;        // quantidade de cachos colhidos
    kgcolhidos: number;    // quantidade colhida em kg
    media: number;         // média por planta
    idarea: number;        // id da área
    area: {
        idarea: number;
        idlote: number;
        hect: number;      // hectares totais
        hectplant: number; // hectares plantados
        plantas: number;   // número de plantas
        area: string;      // nome/identificação da área
    };
}


export interface Coracoes {
    area: string;         // identificação da área, ex: "N1"
    coracoes: number;     // quantidade de corações
    semanacorte: number;  // semana do corte/colheita
    semanaprev: number;   // semana prevista
    hex: string;          // cor em hexadecimal para visualização
}

export interface DataApi {
    params: Params,
    previsao: Previsao[],
    previsto: Previsto[],
    realizado: Realizado[],
    coracoes: Coracoes
}

export interface LibsPrevContext {
    updateState: <K extends keyof StatesPrevContext>(key: K, value: StatesPrevContext[K]) => void
    updateStates: (values: Partial<StatesPrevContext>) => void
    loadPrevisao: (force: boolean, mode: "previsao" | "coracoes") => Promise<void>
    openModal: () => void
    closeModal: () => void
    convertPrev: (data: Previsao[], mode: "previsao" | "coracoes") => void
    convertPrevRealizado: (previsto: Previsto[], realizado: Realizado[]) => void
    filterCoracoesSemana: (data?: CorteCoracaoSemanal[], filtro?: number) => void
}


export interface PropsPrevContext {
    states: StatesPrevContext
    libs: LibsPrevContext
}

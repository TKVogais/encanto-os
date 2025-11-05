export interface MediaColheitasArea {
   kgcolhidos: number,
   areas: string,
   cachos: number,
   mes: number
};

export interface LinhaMedias {
   area: string
   values: number[]
}

export interface StatesMediasColheitaContext {
   mode: "create" | "update",
   load: boolean,
   message: string,
   medias: MediaColheitasArea[]
   mediasFiltered: LinhaMedias[]
   isOpen: boolean
}

export interface LibsMediasColheitaContext {
   updateState: <K extends keyof StatesMediasColheitaContext>(key: K, value: StatesMediasColheitaContext[K]) => void
   updateStates: (values: Partial<StatesMediasColheitaContext>) => void
   loadMediasColheitas: (force: boolean) => Promise<void>
   openModal: () => void
   closeModal: () => void
   filterMediasColheitas: (data: MediaColheitasArea[]) => void
}


export interface PropsMediasColheitaContext {
   states: StatesMediasColheitaContext
   libs: LibsMediasColheitaContext
}

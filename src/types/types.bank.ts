export interface Bank {
   idbanco: number,
   banco: string,
   codigo: string,
   urlimage: string,
   cnpj: string
}

export interface StatesBankContext {
   mode: "create" | "update",
   load: boolean,
   message: string,
   status: number,
   selectedBank: Bank
   bank: Bank
   banks: Bank[],
   isOpen: boolean
}

export interface LibsBankContext {
   updateState: <K extends keyof StatesBankContext>(key: K, value: StatesBankContext[K]) => void
   updateStates: (values: Partial<StatesBankContext>) => void
   statusForVariant: (status: number) => "success" | "warning" | "error" | "info",
   updateBank: <K extends keyof Bank>(key: K, value: Bank[K]) => void
   createUpdateBank: (mode: "create" | "update", closeModal?: () => void) => void
   loadBancos: (force: boolean) => Promise<void>
   openModal: () => void
   closeModal: () => void
}


export interface PropsBankContext {
   states: StatesBankContext
   libs: LibsBankContext
}
import { Bank, StatesBankContext } from "@/types/types.bank";


export const setupBank: Bank = {
   idbanco: 0,
   banco: "",
   codigo: "",
   urlimage: "",
   cnpj: ""
}


export const setupStatesBanks: StatesBankContext = {
   mode: "create",
   load: false,
   message: "",
   status: 0,
   selectedBank: setupBank,
   bank: setupBank,
   banks: [],
   isOpen: false
}


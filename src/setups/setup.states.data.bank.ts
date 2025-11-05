import { DataBank } from "@/types/types.data.bank";
import { setupBank } from "./setup.states.bank";

export const setupDataBank: DataBank = {
    iddatabank: 0,
    idpessoa: 0,
    pix: "",
    conta: "",
    agencia: "",
    tipoconta: "C",
    banco: setupBank
}
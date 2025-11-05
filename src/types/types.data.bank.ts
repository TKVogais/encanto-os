import { Bank } from "./types.bank";

export interface DataBank {
    iddatabank: number,
    idpessoa: number,
    pix: string,
    conta: string,
    agencia: string,
    tipoconta: string,
    banco: Bank
}
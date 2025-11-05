import { delay } from "@/lib/delay"

export const createUpdateBankMocked = async() => {
   await delay()
   const probabilty = Math.random() * 100
   if (probabilty >= 70) {
      return {
         message: "O banco já está cadastrado!",
         status: 400
      }
   }
   if (probabilty >= 30 && probabilty < 70) {
      return {
         message: "Banco cadastrado com sucesso!",
         status: 200
      }
   } else {
      return {
         message: "Falha ao cadastrar o banco!",
         status: 500
      }
   }
}
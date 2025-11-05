export const signinMocked = async (user: string, password: string) => {
   const mockedUsers = [{ user: "gabriel", password: "teste" }]
   const userFiltered = mockedUsers.find((userMocked) => userMocked.user === user)

   if (!userFiltered || userFiltered.password !== password) {
      return {
         message: "Os dados fornecidos estão incorretos",
         status: 400
      }
   }

   return {
      message: "Login realizado com sucesso!",
      status: 200
   }
}
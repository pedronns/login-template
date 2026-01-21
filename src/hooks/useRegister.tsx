import { User, RegisterPayload } from "src/compiler/types"
import { useUser } from "./useUser"

export const useRegister = () => {
  const { addUser, user } = useUser()

  const register = async (payload: RegisterPayload): Promise<User> => {
    // validação mínima
    if (!payload.email || !payload.password) {
      throw new Error("Dados inválidos")
    }

    // salva direto
    addUser(payload)

    return payload
  }

  return { user, register }
}

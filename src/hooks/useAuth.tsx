import { LoginRequest } from "src/compiler/types"
import { useUser } from "./useUser"

export const useAuth = () => {
  const { user, addUser, removeUser } = useUser()

  const login = async (
    credentials: LoginRequest,
    setError: (msg: string) => void
  ): Promise<void> => {
    const storedUser = localStorage.getItem("user")

    if (!storedUser) {
      setError("Nenhum usuário registrado")
      return
    }

    const parsedUser = JSON.parse(storedUser)

    if (
      parsedUser.email !== credentials.email ||
      parsedUser.password !== credentials.password
    ) {
      setError("E-mail ou senha inválidos")
      return
    }

    addUser(parsedUser)
  }

  const logout = (): void => {
    removeUser()
  }

  return { user, login, logout }
}

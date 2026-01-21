import { useContext } from "react"
import { User } from "src/compiler/types"
import { AuthContext } from "src/context/AuthContext"

export const useUser = () => {
  const { user, setUser } = useContext(AuthContext)

  const addUser = (user: User): void => {
    setUser(user)
    localStorage.setItem("user", JSON.stringify(user))
  }

  const removeUser = (): void => {
    setUser(null)
  }

  return { user, addUser, removeUser, setUser }
}

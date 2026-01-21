import { createContext, useState, ReactNode } from "react"
import { User } from "src/compiler/types"
import { useLocalStorage } from "src/hooks/useLocalStorage"

interface AuthContextType {
    user: User | null
    setUser: (user: User | null) => void
}

export const AuthContext = createContext<AuthContextType>({
    user: null,
    setUser: () => {},
})

interface ProviderProps {
    children: ReactNode
}

const Provider = ({ children }: any) => {
    const { getItem } = useLocalStorage()

    const [user, setUser] = useState<User | null>(() => {
        const storedUser = getItem("user")
        return storedUser ? JSON.parse(storedUser) : null
    })

    return (
        <AuthContext.Provider value={{ user, setUser }}>
            {children}
        </AuthContext.Provider>
    )
}

const AuthProvider = {
    Provider,
    Consumer: AuthContext.Consumer,
}

export default AuthProvider

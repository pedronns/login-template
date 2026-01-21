import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import { Alert, Button } from "flowbite-react"
import { useAuth } from "src/hooks/useAuth"
import Loader from "src/components/Loader"
import Input from "../components/Input"

const LoginPage = () => {
    type Event = React.ChangeEvent<HTMLInputElement>

    const { login, user } = useAuth()
    const navigate = useNavigate()

    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [loading, setLoading] = useState(false)
    const [isShown, setIsShown] = useState(false)

    const [error, setError] = useState<string | null>(null)

    const handleLogin = async () => {
        setError(null)
        setLoading(true)

        await login({ email, password }, (msg: string) => setError(msg))

        setLoading(false)
    }

    useEffect(() => {
        if (user) navigate("/")
    }, [user, navigate])

    return (
        <section
            className={`
                mx-auto
                mt-10
                flex
                max-w-md
                flex-col
                gap-6
                rounded-2xl
                bg-white/60
                p-8
                shadow-lg
                backdrop-blur-sm
            `}
        >
            {error && <Alert color="failure">{error}</Alert>}

            <Input
                id="email"
                name="email"
                label="E-mail"
                type="email"
                value={email}
                onChange={(e: Event) => setEmail(e.target.value)}
            />

            <Input
                id="password"
                name="passowrd"
                label="Senha"
                type={isShown ? "text" : "password"}
                value={password}
                onChange={(e: Event) => setPassword(e.target.value)}
            />

            <Button color="light" onClick={() => setIsShown((prev) => !prev)}>
                {isShown ? "Ocultar" : "Mostrar"}
            </Button>

            <Button onClick={handleLogin} disabled={loading}>
                {loading ? <Loader /> : "Entrar"}
            </Button>
        </section>
    )
}

export default LoginPage

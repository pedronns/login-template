import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { Alert, Button } from "flowbite-react"

import Loader from "src/components/Loader"
import Input from "src/components/Input"
import { useRegister } from "src/hooks/useRegister"
import { RegisterPayload } from "src/compiler/types"

const RegisterPage = () => {
    const navigate = useNavigate()
    const { register } = useRegister()

    const [formData, setFormData] = useState<Omit<RegisterPayload, "password">>(
        {
            firstname: "",
            lastname: "",
            email: "",
        },
    )

    const [password, setPassword] = useState("")
    const [error, setError] = useState<string | null>(null)
    const [loading, setLoading] = useState(false)
    const [isShown, setIsShown] = useState(false)

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target
        setFormData((prev) => ({ ...prev, [name]: value }))
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setError(null)
        setLoading(true)

        try {
            console.log({
                firstname: formData.firstname,
                lastname: formData.lastname,
                email: formData.email,
                password,
            })
            await register({
                ...formData,
                password,
            })

            navigate("/", {
                state: { successMessage: "Conta criada com sucesso!" },
            })
        } catch (err: any) {
            setError(err.message ?? "Erro ao criar conta")
        } finally {
            setLoading(false)
        }
    }

    return (
        <section
            className="mx-auto
                mt-10
                flex
                max-w-md
                flex-col
                gap-6
                rounded-2xl
                bg-white/60
                p-8
                shadow-lg
                backdrop-blur-sm"
        >
            {error && <Alert color="failure">{error}</Alert>}

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <Input
                    id="firstname"
                    name="firstname"
                    label="Nome"
                    value={formData.firstname}
                    onChange={handleInputChange}
                />

                <Input
                    id="lastname"
                    name="lastname"
                    label="Sobrenomes"
                    value={formData.lastname}
                    onChange={handleInputChange}
                />

                <Input
                    id="email"
                    name="email"
                    label="E-mail"
                    type="email"
                    value={formData.email}
                    onChange={handleInputChange}
                />

                <Input
                    id="password"
                    name="password"
                    label="Senha"
                    type={isShown ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />

                <Button
                    color="light"
                    type="button"
                    onClick={() => setIsShown((prev) => !prev)}
                >
                    {isShown ? "Ocultar senha" : "Mostrar senha"}
                </Button>

                <Button type="submit" disabled={loading}>
                    {loading ? <Loader /> : "Criar conta"}
                </Button>
            </form>
        </section>
    )
}

export default RegisterPage

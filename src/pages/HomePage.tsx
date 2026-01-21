import { useEffect, useState } from "react"
import { Link, useLocation, useNavigate } from "react-router-dom"
import { Alert } from "flowbite-react"
import { useAuth } from "src/hooks/useAuth"

const HomePage = () => {
    const { user } = useAuth()
    const location = useLocation()
    const navigate = useNavigate()

    const successMessage = location.state?.successMessage
    const greeting = user ? `Olá, ${user.firstname}!` : "Olá!"
    const [showSuccessMessage, setShowSuccessMessage] = useState(
        Boolean(successMessage),
    )

    useEffect(() => {
        if (!showSuccessMessage) return

        const timer = setTimeout(() => {
            setShowSuccessMessage(false)
            navigate(".", { state: undefined })
        }, 5000)

        return () => clearTimeout(timer)
    }, [showSuccessMessage, navigate])

    return (
        <>
            {showSuccessMessage && successMessage && (
                <Alert color="success" className="mb-4">
                    {successMessage}
                </Alert>
            )}

            <section
                className={`
                    mx-auto
                    mt-10
                    flex
                    min-h-[300px]
                    max-w-[50%]
                    flex-col
                    items-center
                    justify-center
                    rounded-2xl
                    bg-white
                    p-10
                    text-center
                    shadow-lg

                `}
            >
                <h2 className="mb-6 text-2xl font-bold sm:text-4xl">
                    {greeting}
                </h2>

                <p className="mb-8 text-lg text-gray-500">
                    Esta é uma página mock de login feita com React e
                    Tailwind CSS
                </p>

                {!user && (
                    <div className="flex flex-col gap-4">
                        <Link
                            to="register"
                            className="rounded-3xl border-2 px-6 py-2.5 font-semibold text-gray-500 transition hover:bg-white hover:text-black"
                        >
                            Criar uma conta
                        </Link>

                        <Link
                            to="login"
                            className="rounded-3xl border-2 px-6 py-2.5 font-semibold text-gray-500 transition hover:bg-white hover:text-black"
                        >
                            Entrar
                        </Link>
                    </div>
                )}
            </section>
        </>
    )
}

export default HomePage

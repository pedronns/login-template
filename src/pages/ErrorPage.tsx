import { Link } from "react-router-dom"
import { Button } from "flowbite-react"

const ErrorPage = () => {
    return (
        <div className="flex min-h-screen flex-col items-center justify-center text-center">
            <h1 className="mb-3 text-7xl font-bold">404</h1>

            <h2 className="mb-3 text-2xl font-semibold">
                Página não encontrada
            </h2>

            <p className="mb-6 text-gray-500">
                Desculpe, a página que você está procurando não existe.
            </p>

            <Button>
                <Link to="/">Voltar para a Home</Link>
            </Button>
        </div>
    )
}

export default ErrorPage

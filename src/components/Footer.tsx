export default function Footer() {
    return (
        <footer className="py-3 text-center text-sm text-gray-500">
            <p className="mt-1 mb-2">
                Baseado no template de{" "}
                <a
                    href="https://github.com/manuelson/react-login-template"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-blue-600 hover:underline"
                >
                    manuelson
                </a>
            </p>
            <p>
                © {new Date().getFullYear()} Pedro Nunes ·{" "}
                <a
                    href="https://github.com/pedronns/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-blue-600 hover:underline"
                >
                    GitHub
                </a>
            </p>
        </footer>
    )
}

import { Button, Navbar } from "flowbite-react"
import { Link, NavLink, useNavigate } from "react-router-dom"
import styles from "./NavBar.module.css"
import { useAuth } from "src/hooks/useAuth"

const NavBar = () => {
    const navigate = useNavigate()
    const { user, logout } = useAuth()

    const handleLogout = () => {
        logout()
        navigate("/login")
    }

    return (
        <Navbar fluid className="bg-white">
            <Navbar.Brand as={Link} to="/">
                <span className="self-center whitespace-nowrap text-xl font-semibold">
                    React Login
                </span>
            </Navbar.Brand>

            <div className="flex md:order-2">
                {user ? (
                    <Button color="light" onClick={handleLogout}>
                        Sair
                    </Button>
                ) : (
                    <Button as={NavLink} to="/login">
                        Entrar
                    </Button>
                )}

                <Navbar.Toggle />
            </div>

            <Navbar.Collapse>
                <NavLink to="/">Home</NavLink>
                <NavLink to="/tbd">TBD</NavLink>
                <NavLink to="/tbd">TBD</NavLink>
                <NavLink to="/tbd">TBD</NavLink>
                <NavLink to="/tbd">TBD</NavLink>
            </Navbar.Collapse>
        </Navbar>
    )
}

export default NavBar

import { Link } from 'react-router-dom';
import { useAuth } from '../Context/AuthContext';
import Button from "@mui/material/Button";

export default function Navbar() {

    const { token, logout } = useAuth()

    return (

        <nav className='flex justify-center gap-6'>
            <h1>{token ? "Logged in" : "Guest"}</h1>

            <Link to="/">Home</Link>
            <Link to="/games">Games</Link>

            {token ? (
                <>
                    <Link to="/profilepage">Profile</Link>
                    <Link to="/cart">Cart</Link>
                    <Link to="/orders">My Orders</Link>
                    <Button onClick={logout}>Logout</Button>
                </>
            ) : (
                <>
                    <Link to="/login">Login</Link>
                    <Link to="/register">Register</Link>
                </>
            )}
        </nav>
    );
}

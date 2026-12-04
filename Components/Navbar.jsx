import { Link } from 'react-router-dom';
import { useAuth } from '../Context/AuthContext';
import Button from "@mui/material/Button";

export default function Navbar() {

    const { token, role, logout } = useAuth()

    return (

        <nav className='flex justify-center gap-6'>
            <h1>{token && role ? "Logged in" : "Guest"}</h1>

            <Link to="/">Home</Link>
            <Link to="/games">Games</Link>


            {token && role === "customer" && (
                <>
                    <Link to="/profilepage">Profile</Link>
                    <Link to="/cart">Cart</Link>
                    <Link to="/orders">My Orders</Link>
                </>
            )}

            {token && (role==="admin" || role==="employee") && (

                    <Link to="/manage-orders">Manage Orders</Link>
                    
            )
            }

            {token && role==="admin" && 
            (
               <>
                <Link to="/manage-games">Manage Games</Link>
                <Link to="/manage-workers">Manage Workers</Link>
               </>
            )
            }

            {(!token || !role) && (
                <>
                    <Link to="/register">Register</Link>
                    <Link to="/login">Login</Link>
                    <Link to="/staff-login">Staff Login</Link>
                </>
            )}
            

            {token && (
                <Button onClick={logout}>Logout</Button>
            )}

        </nav>
    );
}

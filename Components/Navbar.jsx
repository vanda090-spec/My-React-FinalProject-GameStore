import { Link, NavLink } from 'react-router-dom';
import { useAuth } from '../Context/AuthContext';
import Button from "@mui/material/Button";


export default function Navbar() {

    const { token, role, logout } = useAuth()
    const navStyle = ({ isActive }) =>
        `text-sm font-medium transition-colors duration-200
    ${isActive
            ? "text-primary"
            : "text-muted hover:text-primary"
        }`

    return (

        <nav className="flex items-center justify-between  bg-surface border-b border-border  px-8 py-4">
            <Link to="/" className="text-2xl font-bold tracking-wider">    GAME<span className="text-primary">STORE</span></Link>
            <div className="flex items-center gap-6">
                <NavLink to="/" end className={navStyle}>Home </NavLink>

                <NavLink to="/games" className={navStyle}>Games</NavLink>
                {token && role === "customer" && (
                    <>
                        <NavLink to="/profilepage" className={navStyle}>Profile</NavLink>
                        <NavLink to="/cart" className={navStyle}>Cart</NavLink>
                        <NavLink to="/orders" className={navStyle}>My Orders</NavLink>
                    </>
                )}

                {token && (role === "admin" || role === "employee") && (

                    <NavLink to="/manage-orders" className={navStyle}>Manage Orders</NavLink>

                )
                }

                {token && role === "admin" &&
                    (
                        <>
                            <NavLink to="/manage-games" className={navStyle}>Manage Games</NavLink>
                            <NavLink to="/manage-workers" className={navStyle}>Manage Workers</NavLink>
                        </>
                    )
                }
            </div>
            <div className="flex items-center gap-4">
                <span className="text-xs text-muted border border-border
                 rounded-full px-3 py-1">
                    {token && role ? "Logged in" : "Guest"}
                </span>

                {(!token || !role) && (
                    <>
                        <NavLink to="/register" className={navStyle}>Register</NavLink>
                        <NavLink to="/login" className={navStyle}>Login</NavLink>
                        <NavLink to="/staff-login" className={navStyle}>Staff Login</NavLink>
                    </>
                )}


                {token && (
                    <Button
                        onClick={logout}
                        variant="outlined"
                        sx={{
                            color: "#EF4444",
                            borderColor: "#EF4444",
                            borderRadius: "8px",
                            textTransform: "none",
                            "&:hover": {
                                backgroundColor: "#EF444420",
                                borderColor: "#EF4444"
                            }
                        }}
                    >
                        Logout
                    </Button>
                )}
            </div>
        </nav>
    );
}

import { Link, NavLink } from 'react-router-dom';
import { useAuth } from '../Context/AuthContext';
import Button from "@mui/material/Button";


export default function Navbar() {

    const { token, role, logout } = useAuth()

    const isAuthenticated = Boolean(token && role)

    const navStyle = ({ isActive }) =>
        `text-sm font-medium transition-colors duration-200
    ${isActive
            ? "text-primary"
            : "text-muted hover:text-primary"
        }`

    return (

        <nav className="flex flex-wrap items-center justify-between
            gap-4 bg-surface border-b border-border
            px-4 md:px-8 py-4">
            <Link to="/" className="text-2xl font-bold tracking-wider"> GAME<span className="text-primary">STORE</span></Link>
            <div className="flex flex-wrap items-center gap-3 md:gap-6">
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
                            <NavLink to="/view-customers" className={navStyle}>View Customers </NavLink>
                            <NavLink to="/dashboard" className={navStyle}>Dashboard </NavLink>

                        </>
                    )
                }
            </div>
            <div className="flex flex-wrap items-center gap-2 md:gap-4">
                <span className="text-xs text-muted border border-border
                 rounded-full px-3 py-1">
                    {isAuthenticated ? "Logged in" : "Guest"}
                </span>

                {!isAuthenticated && (
                    <>
                        <NavLink to="/register" className={navStyle}>Register</NavLink>

                        <NavLink to="/login" className="bg-primary text-white px-5 py-2 rounded-lg text-sm font-medium hover:bg-primary/80 transition-colors duration-200"
                        >
                            Login
                        </NavLink>

                        <NavLink
                            to="/staff-login"
                            className="border border-border text-muted px-4 py-2
                            rounded-lg text-sm font-medium hover:border-primary
                             hover:text-primary transition-colors duration-200"
                        >
                            Staff Login
                        </NavLink>
                    </>
                )}


                {isAuthenticated && (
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

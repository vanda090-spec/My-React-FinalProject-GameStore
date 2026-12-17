import { useState } from "react";
import Button from "@mui/material/Button";
import { useAxios } from "../Services/GameStore";
import { useAuth } from "../Context/AuthContext"
import { useNavigate } from "react-router-dom";

export default function LoginForm() {
    const [user, setUser] = useState({
        userName: "",
        userPassword: ""
    })

    const { login } = useAuth()
    const api = useAxios()
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate()

    const handleChange = (e) => {

        setUser({
            ...user,
            [e.target.name]: e.target.value
        })
    }

    const handleLogin = (e) => {
        e.preventDefault()
        setError("")
        if (user.userName.trim() === "" || user.userPassword === "") {
            setError("Username and password are required")
            return
        }
        setLoading(true)
        api.post('/main/users/auth/login', user)
            .then((response) => {
                login(response.data.token)
                navigate("/", { state: { message: "Logged in successfully" } })

            })
            .catch((error) => {

                const data = error.response?.data

                const message = typeof data === "string"
                    ? data
                    : data?.message || error.message

                setError(message)
            })
            .finally(() => {
                setLoading(false)
            })
    }


    return (
        <div className="w-full">

            {error && (

                <div className="bg-danger/10 border border-danger/30
                    text-danger text-sm rounded-lg p-3 mb-5"
                    role="alert">
                    {error}
                </div>
            )}

            <form onSubmit={handleLogin} className="space-y-5">
                <div>
                    <label htmlFor="userName"
                        className="block text-sm font-medium mb-2">
                        Username:
                    </label>

                    <input
                        id="userName"
                        type="text"
                        name="userName"
                        value={user.userName}
                        onChange={handleChange}
                        placeholder="Enter your username"
                        autoComplete="username"
                        className="w-full bg-background border border-border
                     rounded-lg px-4 py-3 outline-none
                      focus:border-primary transition-colors"
                    />
                </div>
                <div>

                    <label htmlFor="userPassword"
                        className="block text-sm font-medium mb-2">
                        Password:
                    </label>
                    <input
                        id="userPassword"
                        type="password"
                        name="userPassword"
                        value={user.userPassword}
                        onChange={handleChange}
                        placeholder="Enter your password"
                        autoComplete="current-password"
                        className="w-full bg-background border border-border
                     rounded-lg px-4 py-3 outline-none
                      focus:border-primary transition-colors"
                    />

                </div>

                <Button
                    type="submit"
                    disabled={loading}
                    variant="contained"
                    fullWidth
                    sx={{
                        backgroundColor: "var(--color-primary)",
                        color: "white",
                        borderRadius: "8px",
                        textTransform: "none",
                        padding: "12px",
                        fontWeight: 600,

                        "&:hover": {
                            backgroundColor: "var(--color-primary)",
                            opacity: 0.85
                        },

                        "&.Mui-disabled": {
                            backgroundColor: "var(--color-border)",
                            color: "var(--color-muted)"
                        }
                    }}
                >
                    {loading ? "Logging in..." : "Login"}
                </Button>
            </form>
        </div>
    )
}
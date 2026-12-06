import { useState } from "react";
import Button from "@mui/material/Button";
import { useAxios } from "../Services/GameStore";
import { useAuth } from "../Context/AuthContext"
import { useNavigate } from "react-router-dom";

export default function StaffLoginForm() {
    const [worker, setWorker] = useState({
        WorkerEmail: "",
        WorkerPassword: ""
    })

    const { login } = useAuth()
    const api = useAxios()
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate()

    const handleChange = (e) => {

        setWorker({
            ...worker,
            [e.target.name]: e.target.value
        })
    }

    const handleLogin = (e) => {
        e.preventDefault()
        setError("")
        if (worker.WorkerEmail.trim() === "" || worker.WorkerPassword === "") {
            setError("Email and password are required")
            return
        }
        setLoading(true)
        api.post('/main/workers/login', worker)
            .then((response) => {
                login(response.data.token)
                navigate("/", { state: { message: "Logged in successfully" } })

            })
            .catch((error) => {
                setError(error.response?.data?.message || error.message)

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
                    <label htmlFor="WorkerEmail"
                        className="block text-sm font-medium mb-2">
                        Email:
                    </label>

                    <input
                        id="WorkerEmail"
                        type="email"
                        name="WorkerEmail"
                        value={worker.WorkerEmail}
                        onChange={handleChange}
                        placeholder="Enter your email"
                        autoComplete="username"
                        className="w-full bg-background border border-border
                    rounded-lg px-4 py-3 outline-none
                    focus:border-primary transition-colors"
                    />
                </div>

                <div>
                    <label htmlFor="WorkerPassword"
                        className="block text-sm font-medium mb-2">
                        Password:
                    </label>

                    <input
                        id="WorkerPassword"
                        type="password"
                        name="WorkerPassword"
                        value={worker.WorkerPassword}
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
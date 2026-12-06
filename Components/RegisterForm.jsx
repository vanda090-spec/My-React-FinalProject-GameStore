import Button from "@mui/material/Button";
import { useState } from "react";
import { useAxios } from "../Services/GameStore";
import { useNavigate } from "react-router-dom";


export default function RegisterForm() {

    const [user, setUser] = useState({
        userName: "",
        userPassword: "",
        userEmail: "",
        userPhone: "",
        userCountry: ""
    })

    const api = useAxios();
    const navigate = useNavigate()
    const [error, setError] = useState("")
    const [loading, setLoading] = useState(false)

    const handleChange = (e) => {
        setUser({
            ...user,
            [e.target.name]: e.target.value
        })
    }


    const handleRegister = (e) => {
        e.preventDefault()
        setError("")
        if (
            user.userName.trim() === "" ||
            user.userPassword.trim() === "" ||
            user.userEmail.trim() === "" ||
            user.userPhone.trim() === "" ||
            user.userCountry.trim() === ""
        ) {
            setError("All fields are required")
            return
        }
        setLoading(true)
        api.post('/main/users/auth/register', user)
            .then(() => {
                navigate("/login", {
                    state: { message: "Registration successful!" }
                })
            })
            .catch((error) => {
                setError(error.response?.data?.message || error.message)
            })
            .finally(() => {
                setLoading(false)
            })
    }

    return (
        <>
            <div className="w-full">

                {error && (
                    <div className="bg-danger/10 border border-danger/30
                         text-danger text-sm rounded-lg p-3 mb-5"
                        role="alert">
                        {error}
                    </div>
                )}

                <form onSubmit={handleRegister} className="space-y-5">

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
                            className="w-full bg-background border border-border rounded-lg px-4 py-3 outline-none focus:border-primary transition-colors" />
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
                            autoComplete="new-password"
                            className="w-full bg-background border border-border rounded-lg px-4 py-3 outline-none focus:border-primary transition-colors" />
                    </div>

                    <div>
                        <label htmlFor="userEmail"
                            className="block text-sm font-medium mb-2">
                            Email:
                        </label>

                        <input
                            id="userEmail"
                            type="email"
                            name="userEmail"
                            value={user.userEmail}
                            onChange={handleChange}
                            placeholder="Enter your email"
                            autoComplete="email"
                            className="w-full bg-background border border-border rounded-lg px-4 py-3 outline-none focus:border-primary transition-colors" />
                    </div>

                    <div>
                        <label htmlFor="userPhone"
                            className="block text-sm font-medium mb-2">
                            Phone:
                        </label>

                        <input
                            id="userPhone"
                            type="tel"
                            name="userPhone"
                            value={user.userPhone}
                            onChange={handleChange}
                            placeholder="Enter your phone number"
                            autoComplete="tel"
                            className="w-full bg-background border border-border rounded-lg px-4 py-3 outline-none focus:border-primary transition-colors" />
                    </div>

                    <div>
                        <label htmlFor="userCountry"
                            className="block text-sm font-medium mb-2">
                            Country:
                        </label>

                        <input
                            id="userCountry"
                            type="text"
                            name="userCountry"
                            value={user.userCountry}
                            onChange={handleChange}
                            placeholder="Enter your country"
                            autoComplete="country-name"
                            className="w-full bg-background border border-border rounded-lg px-4 py-3 outline-none focus:border-primary transition-colors" />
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
                        {loading ? "Registering..." : "Register"}
                    </Button>

                </form>
            </div>
        </>
    )
}
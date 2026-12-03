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
                setError(error.response?.data?.message || error.message)

            })
            .finally(() => {
                setLoading(false)
            })
    }


    return (
        <div className="flex justify-center">
            {error}
            <form onSubmit={handleLogin}><h1>Username:<input type="text" name="userName" value={user.userName} onChange={handleChange}></input></h1>
                <h1>Password:<input type="password" name="userPassword" value={user.userPassword} onChange={handleChange}></input></h1>
                <Button type="submit" disabled={loading} >{loading ? "Logging in..." : "Enter"}</Button>
            </form>

        </div>
    )
}
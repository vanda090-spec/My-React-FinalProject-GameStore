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
        <div className="flex justify-center">
            {error}
            <form onSubmit={handleLogin}><h1>Email:<input type="email" name="WorkerEmail" value={worker.WorkerEmail} onChange={handleChange}></input></h1>
                <h1>Password:<input type="password" name="WorkerPassword" value={worker.WorkerPassword} onChange={handleChange}></input></h1>
                <Button type="submit" disabled={loading} >{loading ? "Logging in..." : "Enter"}</Button>
            </form>

        </div>
    )
}
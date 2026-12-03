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
    const navigate=useNavigate()
    const [error,setError]=useState("")
    const [loading,setLoading]=useState(false)

    const handleChange = (e) => {
        setUser({
            ...user,
            [e.target.name]: e.target.value
        })
    }


    const handleRegister = (e) => {
        e.preventDefault()
        setError("")
         if (user.userName.trim() === "" || user.userPassword === "" || user.userEmail==="" || user.userPhone==="" || user.userCountry==="") {
            setError("All fields are required")
            return
        }
        setLoading(true)
        api.post('/main/users/auth/register', user)
            .then(() => {
                navigate("/login",{
                    state: { message: "Registration successful!" }
                })
            })
            .catch((error) => {
                setError(error.response?.data?.message || error.message)
            })
            .finally(()=>{
                setLoading(false)
            })
    }

    return (
        <>
            <div className="flex justify-center">
                {error}
                <form onSubmit={handleRegister}>
                    <h1 >Username:<input type="text" name="userName" value={user.userName} onChange={handleChange} /></h1>
                    <h1>Password:<input type="password" name="userPassword" value={user.userPassword} onChange={handleChange} /></h1>
                    <h1>Email:<input type="text" name="userEmail" value={user.userEmail} onChange={handleChange} /></h1>
                    <h1>Phone:<input type="text" name="userPhone" value={user.userPhone} onChange={handleChange} /></h1>
                    <h1>Country:<input type="text" name="userCountry" value={user.userCountry} onChange={handleChange} /></h1>
                    <Button type="submit" disabled={loading}>{loading ? "Registering..." : "Register"}</Button>
                </form>
            </div>
        </>
    )
}
import { useState } from "react";
import Button from "@mui/material/Button";
import { useAxios } from "../Services/GameStore";
import {useAuth} from "../Context/AuthContext"

export default function LoginForm() {
    const [user, setUser] = useState({
        userName: "",
        userPassword: ""
    })
    const {login}=useAuth()

      const api=useAxios()

    const handleChange = (e) => {
        setUser({
            ...user,
            [e.target.name]: e.target.value
        })
    }

    const handleLogin = (e) => {
        e.preventDefault()
           api.post('/main/users/auth/login',user)
    .then((response)=>{
        login(response.data.token)
    })
    .catch((error)=>{
        console.log(error.message);

    })
    }

  
    return (
        <div>
            <form  onSubmit={handleLogin}><h1>Username:<input type="text" name="userName" value={user.userName} onChange={handleChange}></input></h1>
                <h1>Password:<input type="password" name="userPassword" value={user.userPassword} onChange={handleChange}></input></h1>
                 <Button type="submit">Enter</Button>
            </form>
           
        </div>
    )
}
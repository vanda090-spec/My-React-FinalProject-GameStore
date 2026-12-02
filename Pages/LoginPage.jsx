import LoginForm from "../Components/LoginForm";
import { useLocation } from "react-router-dom";


export default function LoginPage() {

    const location = useLocation();

    return (
        <div >
            <h1 className="flex justify-center">Login Form</h1>
                {location.state?.message}
                <LoginForm></LoginForm>
            </div>
    )
}


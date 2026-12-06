import LoginForm from "../Components/LoginForm";
import { useLocation, Link } from "react-router-dom";


export default function LoginPage() {

    const location = useLocation();
    return (
        <main className="min-h-[70vh] flex items-center
        justify-center px-4 py-12">

            <div className="w-full max-w-md bg-surface
            border border-border rounded-2xl p-6 md:p-8">

                <div className="text-center mb-8">

                    <h2 className="text-2xl font-bold tracking-wider">
                        GAME<span className="text-primary">STORE</span>
                    </h2>

                    <h1 className="text-3xl font-bold mt-6">
                        Welcome Back
                    </h1>

                    <p className="text-muted text-sm mt-2">
                        Log in to your account
                    </p>

                </div>

                {location.state?.message && (
                    <div className="bg-green-500/10 border border-green-500/30
                        text-green-400 text-sm rounded-lg p-3 mb-5"
                        role="status">
                        {location.state.message}
                    </div>
                )}

                <LoginForm />
                <p className="text-center text-muted text-sm mt-6">
                    Don't have an account?{" "}
                    <Link to="/register"
                        className="text-primary font-medium
                         hover:text-secondary transition-colors">
                        Register
                    </Link>
                </p>

            </div>

        </main>
    )
}


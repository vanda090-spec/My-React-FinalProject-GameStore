import RegisterForm from "../Components/RegisterForm";

export default function RegisterPage() {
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
                        Create Account
                    </h1>

                    <p className="text-muted text-sm mt-2">
                        Start your gaming adventure
                    </p>

                </div>

                <RegisterForm />

            </div>

        </main>
    )
}


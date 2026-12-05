import StaffLoginForm from "../Components/StaffLoginForm"

export default function StaffLoginPage() {

    return (
        <main className="min-h-[70vh] flex items-center
        justify-center px-4 py-12">

            <div className="w-full max-w-md bg-surface
            border border-border rounded-2xl p-8">

                <div className="text-center mb-8">

                    <h2 className="text-2xl font-bold
                    tracking-wider mb-6">
                        GAME<span className="text-primary">STORE</span>
                    </h2>

                    <h1 className="text-3xl font-bold">
                        Staff Login
                    </h1>

                    <p className="text-muted text-sm mt-3">
                        Log in to the staff portal
                    </p>

                </div>

                <StaffLoginForm />

            </div>
        </main>
    )

}
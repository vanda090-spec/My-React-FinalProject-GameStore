import { Link } from "react-router-dom"

export default function AccessDeniedPage() {

    return (
        <main className="min-h-[60vh] flex items-center
                         justify-center px-4 py-12">

            <div className="bg-surface border border-border
                            rounded-xl p-8 md:p-12 text-center
                            max-w-lg w-full">

                <p className="text-danger text-7xl md:text-8xl
                              font-bold mb-4">
                    403
                </p>

                <h1 className="text-3xl font-bold mb-4">
                    Access Denied
                </h1>

                <p className="text-muted mb-8">
                    You do not have permission to access this page.
                </p>

                <Link
                    to="/"
                    className="inline-block bg-primary text-white
                               rounded-lg px-6 py-3 font-medium
                               hover:bg-primary/80 transition-colors"
                >
                    Back to Home
                </Link>

            </div>

        </main>
    )
}
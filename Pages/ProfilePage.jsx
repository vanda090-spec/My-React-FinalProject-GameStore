import { useProfile } from "../Hooks/useProfile";
import LoadingSpinner from "../Components/LoadingSpinner";
import ErrorMessage from "../Components/ErrorMessage";


export default function ProfilePage() {

    const { user, loading, error } = useProfile()

    if (loading) {
        return <LoadingSpinner message="Loading profile..." />
    }

    if (error) {
        return <ErrorMessage message={error} />
    }

    if (user === null) {
        return <ErrorMessage message="Profile not found" />
    }

    return (
        <main className="max-w-7xl mx-auto px-4 md:px-8 py-8">

            <div className="mb-8">

                <p className="text-secondary text-sm font-semibold
                tracking-widest uppercase mb-3">
                    Your Account
                </p>

                <h1 className="text-3xl md:text-5xl font-bold">
                    My <span className="text-primary">Profile</span>
                </h1>

                <p className="text-muted mt-3">
                    View your personal information.
                </p>

            </div>

            <div className="max-w-2xl bg-surface border border-border
                 rounded-xl p-6 md:p-8">

                <div className="flex items-center gap-4 mb-6">

                    <div className="w-16 h-16 rounded-full
                         bg-primary/20 text-primary text-2xl font-bold
                          flex items-center justify-center">

                        {user.userName.charAt(0).toUpperCase()}

                    </div>

                    <div>

                        <h2 className="text-2xl font-bold">
                            {user.userName}
                        </h2>

                        <p className="text-muted text-sm mt-1">
                            Customer Account
                        </p>

                    </div>

                </div>

                <div className="border-t border-border my-6"></div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">

                    <div>
                        <p className="text-muted text-sm mb-1">User ID</p>
                        <p className="font-medium">{user.userID}</p>
                    </div>

                    <div>
                        <p className="text-muted text-sm mb-1">Username</p>
                        <p className="font-medium">{user.userName}</p>
                    </div>

                    <div>
                        <p className="text-muted text-sm mb-1">Email</p>
                        <p className="font-medium break-all">{user.userEmail}</p>
                    </div>

                    <div>
                        <p className="text-muted text-sm mb-1">Phone</p>
                        <p className="font-medium">{user.userPhone}</p>
                    </div>

                    <div>
                        <p className="text-muted text-sm mb-1">Country</p>
                        <p className="font-medium">{user.userCountry}</p>
                    </div>

                </div>

            </div>

        </main>
    )
}


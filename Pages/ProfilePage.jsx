import { useProfile } from "../Hooks/useProfile";
import LoadingSpinner from "../Components/LoadingSpinner";
import ErrorMessage from "../Components/ErrorMessage";
import { useState } from "react";
import EditProfileForm from "../Components/EditProfileForm";
import Button from "@mui/material/Button";
import ChangePasswordForm from "../Components/ChangePasswordForm";


export default function ProfilePage() {

    const { user, loading, error, refreshProfile } = useProfile()
    const [isEditing, setIsEditing] = useState(false)
    const [isChangingPassword, setIsChangingPassword] = useState(false)
    const [success, setSuccess] = useState("")

    const handleSuccess = () => {
        setIsEditing(false)
        setSuccess("Profile updated successfully")
        refreshProfile()
    }

    const handleCancel = () => {
        setIsEditing(false)
    }

    const handlePasswordSuccess = () => {
        setIsChangingPassword(false)
        setSuccess("Password updated successfully")
    }

    const handlePasswordCancel = () => {
        setIsChangingPassword(false)
    }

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

            {success && (
                <div className="max-w-2xl mb-6 rounded-xl
                    border border-green-500/30
                    bg-green-500/10 text-green-400 p-4">
                    {success}
                </div>
            )}
            {isEditing ? (
                <EditProfileForm
                    user={user}
                    onSuccess={handleSuccess}
                    onCancel={handleCancel}
                />
            ) : isChangingPassword ? (
                <ChangePasswordForm
                    onSuccess={handlePasswordSuccess}
                    onCancel={handlePasswordCancel}
                />
            ) : (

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
                    <div className="flex flex-wrap gap-3 mt-4">
                        <Button
                            variant="outlined"
                            onClick={() => {
                                setSuccess("")
                                setIsEditing(true)
                            }}
                            sx={{
                                color: "#8b5cf6",
                                borderColor: "#8b5cf6",
                                textTransform: "none",
                                borderRadius: "10px",
                                "&:hover": {
                                    borderColor: "#7c3aed",
                                    backgroundColor: "#8b5cf610"
                                }
                            }}
                        >
                            Edit Profile
                        </Button>

                        <Button
                            variant="outlined"
                            onClick={() => {
                                setSuccess("")
                                setIsChangingPassword(true)
                            }}
                            sx={{
                                color: "#22d3ee",
                                borderColor: "#22d3ee",
                                textTransform: "none",
                                borderRadius: "10px",
                                "&:hover": {
                                    borderColor: "#06b6d4",
                                    backgroundColor: "#22d3ee10"
                                }
                            }}
                        >
                            Change Password
                        </Button>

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

                        <div>
                            <p className="text-muted text-sm mb-1">
                                Account Type
                            </p>

                            <span className="inline-flex items-center
                     bg-secondary/10 text-secondary
                     rounded-lg px-3 py-1 text-sm font-medium">
                                Customer
                            </span>
                        </div>

                    </div>

                </div>
            )}

        </main>
    )
}


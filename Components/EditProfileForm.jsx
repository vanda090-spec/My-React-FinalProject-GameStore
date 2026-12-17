import { useState } from "react";
import { useAxios } from "../Services/GameStore";
import Button from "@mui/material/Button";
import ErrorMessage from "./ErrorMessage";
import LoadingSpinner from "./LoadingSpinner";

export default function EditProfileForm({ user, onSuccess, onCancel }) {

    const api = useAxios()

    const [profile, setProfile] = useState({userName: user.userName,userEmail:user.userEmail, userPhone: user.userPhone,userCountry: user.userCountry
    })

    const [loading, setLoading] = useState(false)
    const [error, setError] = useState("")

    const handleChange = (e) => {
        setProfile({
            ...profile,
            [e.target.name]: e.target.value
        })
    }

    const handleUpdate = (e) => {
        e.preventDefault()

        if (loading) return

        setError("")

        if (profile.userName.trim() === "" ||profile.userEmail.trim() === "" || profile.userPhone.trim() === "" || profile.userCountry.trim() === "") {
            setError("All fields are required")
            return
        }

        setLoading(true)

        api.put("/main/users/info/me", {
            userName: profile.userName.trim(),
            userEmail: profile.userEmail.trim(),
            userPhone: profile.userPhone.trim(),
            userCountry: profile.userCountry.trim()
        })
            .then(() => {
                onSuccess()
            })
            .catch((error) => {
                setError(error.response?.data?.message ||error.response?.data || error.message)
            })
            .finally(() => {
                setLoading(false)
            })
    }

    const inputClass = "w-full bg-background border border-border rounded-xl px-4 py-3 outline-none focus:border-primary focus:ring-1 focus:ring-primary transition disabled:opacity-50"

    return (
        <form
            onSubmit={handleUpdate}
            className="max-w-2xl bg-surface border border-border
                       rounded-2xl p-6 md:p-8"
        >

            <div className="mb-6">
                <h2 className="text-2xl font-bold text-primary">
                    Edit Profile
                </h2>

                <p className="text-muted text-sm mt-2">
                    Update your personal information.
                </p>
            </div>

            <div className="border-t border-border my-6"></div>

            {error && (
                <div className="mb-6">
                    <ErrorMessage
                        title="Unable to update profile"
                        message={error}
                        compact
                    />
                </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">

                <div>
                    <label
                        htmlFor="userName"
                        className="block text-muted text-sm mb-2"
                    >
                        Username
                    </label>

                    <input
                        id="userName"
                        name="userName"
                        type="text"
                        value={profile.userName}
                        onChange={handleChange}
                        disabled={loading}
                        maxLength={20}
                        className={inputClass}
                    />
                </div>

                <div>
                    <label
                        htmlFor="userEmail"
                        className="block text-muted text-sm mb-2"
                    >
                        Email
                    </label>

                    <input
                        id="userEmail"
                        name="userEmail"
                        type="email"
                        value={profile.userEmail}
                        onChange={handleChange}
                        disabled={loading}
                        className={inputClass}
                    />
                </div>

                <div>
                    <label
                        htmlFor="userPhone"
                        className="block text-muted text-sm mb-2"
                    >
                        Phone
                    </label>

                    <input
                        id="userPhone"
                        name="userPhone"
                        type="tel"
                        value={profile.userPhone}
                        onChange={handleChange}
                        disabled={loading}
                        maxLength={15}
                        className={inputClass}
                    />
                </div>

                <div>
                    <label
                        htmlFor="userCountry"
                        className="block text-muted text-sm mb-2"
                    >
                        Country
                    </label>

                    <input
                        id="userCountry"
                        name="userCountry"
                        type="text"
                        value={profile.userCountry}
                        onChange={handleChange}
                        disabled={loading}
                        className={inputClass}
                    />
                </div>

            </div>

            {loading && (
                <div className="mt-6">
                    <LoadingSpinner
                        message="Updating profile..."
                        compact
                    />
                </div>
            )}

            <div className="border-t border-border my-6"></div>

            <div className="flex flex-wrap justify-end gap-3">

                <Button
                    type="button"
                    variant="outlined"
                    disabled={loading}
                    onClick={onCancel}
                    sx={{
                        color: "#94a3b8",
                        borderColor: "#475569",
                        textTransform: "none",
                        borderRadius: "10px"
                    }}
                >
                    Cancel
                </Button>

                <Button
                    type="submit"
                    variant="contained"
                    disabled={loading}
                    sx={{
                        backgroundColor: "#8b5cf6",
                        textTransform: "none",
                        borderRadius: "10px",
                        "&:hover": {
                            backgroundColor: "#7c3aed"
                        }
                    }}
                >
                    {loading ? "Saving..." : "Save Changes"}
                </Button>

            </div>

        </form>
    )
}
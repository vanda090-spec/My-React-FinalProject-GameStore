import { useState } from "react";
import { useAxios } from "../Services/GameStore";
import Button from "@mui/material/Button";
import ErrorMessage from "./ErrorMessage";
import LoadingSpinner from "./LoadingSpinner";

export default function ChangePasswordForm({ onSuccess, onCancel }) {

    const api = useAxios()

    const [passwords, setPasswords] = useState({
        currentPassword: "",
        newPassword: "",
        confirmPassword: ""
    })

    const [loading, setLoading] = useState(false)
    const [error, setError] = useState("")

    const handleChange = (e) => {
        setPasswords({
            ...passwords,
            [e.target.name]: e.target.value
        })
    }

    const handleUpdate = (e) => {
        e.preventDefault()

        if (loading) return

        setError("")

        if (
            passwords.currentPassword === "" ||
            passwords.newPassword === "" ||
            passwords.confirmPassword === ""
        ) {
            setError("All fields are required")
            return
        }

        if (passwords.newPassword.length < 8) {
            setError("Password must contain at least 8 characters")
            return
        }

        if (passwords.newPassword !== passwords.confirmPassword) {
            setError("Passwords do not match")
            return
        }

        if (passwords.currentPassword === passwords.newPassword) {
            setError("New password must be different from current password")
            return
        }

        setLoading(true)

        api.patch("/main/users/auth/password", {
            currentPassword: passwords.currentPassword,
            newPassword: passwords.newPassword
        })
            .then(() => {
                onSuccess()
            })
            .catch((error) => {
                setError(
                    error.response?.data?.message ||
                    error.response?.data ||
                    error.message
                )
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
                    Change Password
                </h2>

                <p className="text-muted text-sm mt-2">
                    Update your password to keep your account secure.
                </p>
            </div>

            <div className="border-t border-border my-6"></div>

            {error && (
                <div className="mb-6">
                    <ErrorMessage
                        title="Unable to change password"
                        message={error}
                        compact
                    />
                </div>
            )}

            <div className="space-y-6">

                <div>
                    <label
                        htmlFor="currentPassword"
                        className="block text-muted text-sm mb-2"
                    >
                        Current Password
                    </label>

                    <input
                        id="currentPassword"
                        name="currentPassword"
                        type="password"
                        autoComplete="current-password"
                        value={passwords.currentPassword}
                        onChange={handleChange}
                        disabled={loading}
                        className={inputClass}
                    />
                </div>

                <div>
                    <label
                        htmlFor="newPassword"
                        className="block text-muted text-sm mb-2"
                    >
                        New Password
                    </label>

                    <input
                        id="newPassword"
                        name="newPassword"
                        type="password"
                        autoComplete="new-password"
                        value={passwords.newPassword}
                        onChange={handleChange}
                        disabled={loading}
                        className={inputClass}
                    />

                    <p className="text-muted text-xs mt-2">
                        Password must contain at least 8 characters.
                    </p>
                </div>

                <div>
                    <label
                        htmlFor="confirmPassword"
                        className="block text-muted text-sm mb-2"
                    >
                        Confirm New Password
                    </label>

                    <input
                        id="confirmPassword"
                        name="confirmPassword"
                        type="password"
                        autoComplete="new-password"
                        value={passwords.confirmPassword}
                        onChange={handleChange}
                        disabled={loading}
                        className={inputClass}
                    />
                </div>

            </div>

            {loading && (
                <div className="mt-6">
                    <LoadingSpinner
                        message="Updating password..."
                        compact
                    />
                </div>
            )}

            <div className="border-t border-border my-6"></div>

            <div className="flex flex-wrap justify-end gap-3">

                <Button
                    type="button"
                    variant="outlined"
                    onClick={onCancel}
                    disabled={loading}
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
                    {loading ? "Updating..." : "Change Password"}
                </Button>

            </div>
        </form>
    )

}
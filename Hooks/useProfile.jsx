import { useAxios } from "../Services/GameStore";
import { useState, useEffect } from "react";

export function useProfile() {

    const api = useAxios()
    const [user, setUser] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState("")

    useEffect(() => {

        api.get("/main/users/info/me")
            .then((response) => {
                setUser(response.data?.user?? null)
            })
            .catch((error) => {
                if (error.response?.status === 404) {
                    setError("Profile not found")
                }
                else {
                    setError(error.response?.data?.message || error.response?.data || error.message)
                }
            })
            .finally(() => {
                setLoading(false)
            })
    }, [api])
    return { user, loading, error }
}
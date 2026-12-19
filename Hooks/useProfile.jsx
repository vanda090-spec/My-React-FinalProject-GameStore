import { useAxios } from "../Services/GameStore";
import { useState, useEffect } from "react";

export function useProfile() {

    const api = useAxios()
    const [user, setUser] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState("")
    const [refresh, setRefresh] = useState(0)
    
    useEffect(() => {
        let active = true
        setLoading(true)
        setError("")

        api.get("/main/users/info/me")
            .then((response) => {
                if (!active) return
                setUser(response.data?.user ?? null)
            })
            .catch((error) => {
                if (!active) return
                if (error.response?.status === 404) {
                    setError("Profile not found")
                }
                else {
                    setError(error.response?.data?.message || error.response?.data || error.message)
                }
            })
            .finally(() => {
                if (active) {
                    setLoading(false)
                }
            })

        return () => {
            active = false
        }
    }, [api, refresh])

    const refreshProfile = () => {
        setRefresh(prev => prev + 1)
    }

    return { user, loading, error, refreshProfile }
}
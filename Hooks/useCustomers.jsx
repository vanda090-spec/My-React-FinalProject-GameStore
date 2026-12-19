import { useState, useEffect } from "react";
import { useAxios } from "../Services/GameStore";

export function useCustomers() {

    const [customers, setCustomers] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState("")

    const api = useAxios()

    useEffect(() => {
        let active = true
        setLoading(true)
        setError("")

        api.get("/main/users/info")
            .then((response) => {
                if (!active) return
                setCustomers(response.data?.users ?? [])
            })
            .catch((error) => {
                if (!active) return

                const data = error.response?.data
                const message = typeof data === "string"
                    ? data
                    : data?.message || error.message

                if (error.response?.status === 404 && message === "Users not found") {
                    setCustomers([])
                } else {
                    setError(message)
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
    }, [api])

    return { customers, loading, error }
}
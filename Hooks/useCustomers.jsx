import { useState, useEffect } from "react";
import { useAxios } from "../Services/GameStore";

export function useCustomers() {

    const [customers, setCustomers] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState("")

    const api = useAxios()

    useEffect(() => {

        setLoading(true)
        setError("")

        api.get("/main/users/info")
            .then((response) => {
                setCustomers(response.data.users)
            })
            .catch((error) => {

                const data = error.response?.data

                const message = typeof data === "string"
                    ? data
                    : data?.message || error.message

                if (
                    error.response?.status === 404 &&
                    message === "Users not found"
                ) {
                    setCustomers([])
                } else {
                    setError(message)
                }
            })
            .finally(() => {
                setLoading(false)
            })

    }, [])

    return { customers, loading, error }
}
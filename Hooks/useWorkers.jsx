import { useAxios } from "../Services/GameStore";
import { useEffect, useState } from "react";

export function useWorkers() {

    const [workers, setWorkers] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState("")
    const [refresh, setRefresh] = useState(0)
    const api = useAxios()

    useEffect(() => {
        let active = true


        api.get("/main/workers")
            .then((response) => {
                if (!active) return
                setWorkers(response?.data?.workers ?? [])
            })
            .catch((error) => {
                if (!active) return
                setError(error.response?.data?.message || error.response?.data || error.message)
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

    const refreshWorkers = () => {
        setLoading(true)
        setError("")
        setRefresh((prev) => prev + 1)
    }
    return { workers, loading, error, refreshWorkers }
}
import { useAxios } from "../Services/GameStore";
import { useEffect, useState } from "react";

export function useWorkers() {

    const [workers, setWorkers] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState("")
    const [refresh, setRefresh] = useState(0)
    const api = useAxios()


    useEffect(() => {
        setLoading(true)
        setError("")
        api.get("/main/workers")
            .then((response) => {
                setWorkers(response?.data?.workers ?? [])
            })
            .catch((error) => {
                setError(error.response?.data?.message || error.response?.data || error.message)
            })
            .finally(() => {
                setLoading(false)
            })
    }, [api,refresh])

    const refreshWorkers = () => {
        setRefresh((prev) => prev + 1)
    }
    return { workers, loading, error, refreshWorkers }
}
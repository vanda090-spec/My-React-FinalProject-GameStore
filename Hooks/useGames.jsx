import { useState, useEffect } from "react";
import { useAxios } from "../Services/GameStore";

export function useGames() {

    const api = useAxios()
    const [games, setGames] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState("")
    const [refresh, setRefresh] = useState(0)

    useEffect(() => {
        setLoading(true)
        setError("")
        api.get("/main/games")
            .then((response) => {
                setGames(response.data?.games ?? [])
            })
            .catch((error) => {
                setError(error.response?.data?.message || error.message)
            })
            .finally(() => {
                setLoading(false)
            })
    }, [api, refresh])

    const refreshGames = () => {
        setRefresh(prev => prev + 1)
    }

    return { games, loading, error, refreshGames }
}

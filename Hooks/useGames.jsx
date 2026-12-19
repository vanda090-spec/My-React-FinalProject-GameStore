import { useState, useEffect } from "react";
import { useAxios } from "../Services/GameStore";

export function useGames() {

    const api = useAxios()
    const [games, setGames] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState("")
    const [refresh, setRefresh] = useState(0)

    useEffect(() => {
        let active = true
        

        api.get("/main/games")
            .then((response) => {
                if (!active) return
                setGames(response.data?.games ?? [])
            })
            .catch((error) => {
                if (!active) return
                setError(error.response?.data?.message || error.message)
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

    const refreshGames = () => {
        setLoading(true)
        setError("")
        setRefresh(prev => prev + 1)
    }

    return { games, loading, error, refreshGames }
}

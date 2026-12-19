import { useState, useEffect } from "react";
import { useAxios } from "../Services/GameStore";


export function useGameById(id) {


    const api = useAxios()
    const [game, setGame] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState("")


    useEffect(() => {
        let active = true
        setLoading(true)
        setError("")
        setGame(null)

        api.get(`/main/games/${id}`)
            .then((response) => {
                if (!active) return
                setGame(response?.data?.gameId ?? null)
            })
            .catch((error) => {
                if (!active) return
                if (error.response?.status === 404) {
                    setGame(null)
                }
                else {
                    setError(error.response?.data?.message || error.message)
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
    }, [api, id])

    return { game, loading, error }
}
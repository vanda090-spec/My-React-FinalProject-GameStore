import { useState, useEffect } from "react";
import { useAxios } from "../Services/GameStore";

export function useGames() {

    const api = useAxios()
    const [games, setGames] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState("")

    useEffect(() => {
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
    },[api])


    return { games, loading, error }
}

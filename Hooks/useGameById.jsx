import { useState, useEffect } from "react";
import { useAxios } from "../Services/GameStore";


export function useGameById(id) {


    const api = useAxios()
    const [game, setGame] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState("")


    useEffect(() => {

        setLoading(true)
        setError("")
        setGame(null)

        api.get(`/main/games/${id}`)
            .then((response) => {
                setGame(response?.data?.gameId ?? null)
            })
            .catch((error) => {
                if(error.response?.status===404){
                     setError("Game not found")
                }
                else{
                    setError(error.response?.data?.message || error.message)
                }
            })
              .finally(() => {
                setLoading(false)
            })
    },[api,id])

    return { game, loading, error }
}
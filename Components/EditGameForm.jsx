import { useState } from "react";
import { useAxios } from "../Services/GameStore"
import Button from "@mui/material/Button";


export default function EditGameForm({ selectedGame, onGameUpdated, onCancel }) {

    const [game, setGame] = useState(selectedGame)
    const [error, setError] = useState("")
    const [loading, setLoading] = useState(false)
    const api = useAxios()

    const handleChange = (e) => {
        setGame({
            ...game,
            [e.target.name]: e.target.value
        })
    }

    const handleUpdate = (e) => {

        e.preventDefault()
        const price = Number(game.GamePrice)
        setError("")
        if (game.GameName.trim() === "" || game.GamePrice === "" || price < 0 || !Number.isFinite(price) || game.GameCategory.trim() === "") {
            setError("Valid fields are required")
            return
        }
        setLoading(true)
        api.put(`/main/games/${game.GameID}`, {
            GameName: game.GameName,
            GamePrice: price,
            GameCategory: game.GameCategory
        })
            .then(() => {
                onGameUpdated()
                onCancel()
            })
            .catch((error) => {
                setError(error.response?.data?.message ||
                    error.response?.data ||
                    error.message)
            })
            .finally(() => {
                setLoading(false)
            })
    }

    return (
        <>
            <form onSubmit={handleUpdate}>
                {error}
                <h1>Game:<input type="text" name="GameName" value={game.GameName} placeholder="enter name" onChange={handleChange}></input></h1>
                <h1>Price:<input type="number" name="GamePrice" value={game.GamePrice} step="0.01" placeholder="enter price" onChange={handleChange}></input></h1>
                <h1>Category:<input type="text" name="GameCategory" value={game.GameCategory} placeholder="enter category" onChange={handleChange}></input></h1>
                <Button type="submit" disabled={loading}> {loading ? "Updating game..." : "Update"}</Button>
                <Button onClick={onCancel} type="button" disabled={loading}>Cancel </Button>
            </form>
        </>
    )
}
import { useAxios } from "../Services/GameStore";
import { useState } from "react";
import Button from "@mui/material/Button";

export default function AddGameForm({ onGameAdded }) {

    const [game, setGame] = useState({
        GameName: "",
        GamePrice: "",
        GameCategory: ""
    })
    const api = useAxios()
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setGame({
            ...game,
            [e.target.name]: e.target.value
        })
    }

    const handleAdd = (e) => {

        e.preventDefault()
        const price = Number(game.GamePrice)
        setError("")

        if (game.GameName.trim() === "" || game.GamePrice === "" || price < 0 || !Number.isFinite(price) || game.GameCategory.trim() === "") {
            setError("Valid fields are required")
            return
        }
        setLoading(true)
        api.post("/main/games", {
            ...game,
            GamePrice: price
        })
            .then(() => {
                setGame({
                    GameName: "",
                    GamePrice: "",
                    GameCategory: ""
                })
                onGameAdded()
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
            <div>
                <form onSubmit={handleAdd}>
                    {error}
                    <h1>Game Name:<input type="text" value={game.GameName} name="GameName" placeholder="enter name" onChange={handleChange}></input></h1>
                    <h1>Game Price:<input type="number" value={game.GamePrice} name="GamePrice" placeholder="enter price" onChange={handleChange}></input></h1>
                    <h1>GameCategory:<input type="text" value={game.GameCategory} name="GameCategory" onChange={handleChange}></input></h1>
                    <Button type="submit" disabled={loading}>{loading ? "Adding game..." : "Enter"}</Button>
                </form>
            </div>
        </>
    )
}
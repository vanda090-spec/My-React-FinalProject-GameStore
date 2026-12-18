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
        const stock = Number(game.GameStock)
        setError("")

        if (game.GameName.trim() === "" || game.GamePrice === "" || price < 0 || !Number.isFinite(price) || game.GameCategory.trim() === "") {
            setError("Valid fields are required")
            return
        }
        if (game.GameStock == null || game.GameStock === "" || !Number.isInteger(stock) || stock < 0) {
            setError("Game stock must be a non-negative integer")
            return
        }

        const gameData = {
            GameName: game.GameName,
            GamePrice: price,
            GameCategory: game.GameCategory
        }

        if (stock !== Number(selectedGame.GameStock)) {
            gameData.GameStock = stock
        }

        setLoading(true)
        api.put(`/main/games/${game.GameID}`, gameData)
            .then(() => {
                onGameUpdated()
                onCancel()
            })
            .catch((error) => {
                setError(error.response?.data?.message || error.response?.data || error.message)
            })
            .finally(() => {
                setLoading(false)
            })
    }

    return (

        <div className="bg-[#151820] border border-violet-500/30 rounded-xl p-6">

            <div className="flex justify-between items-center mb-1">
                <h2 className="text-xl font-bold text-white">
                    Edit Game
                </h2>

                <span className="text-sm font-medium text-violet-400">
                    #{game.GameID}
                </span>
            </div>

            <p className="text-sm text-gray-400 mb-6">
                Update the selected game details.
            </p>

            <form onSubmit={handleUpdate}>

                {error && (
                    <div
                        role="alert"
                        className="bg-red-500/10 border border-red-500/30 text-red-400 rounded-lg p-3 mb-4 text-sm"
                    >
                        {error}
                    </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">

                    <div className="flex flex-col gap-2">
                        <label
                            htmlFor="editGameName"
                            className="text-sm font-medium text-gray-300"
                        >
                            Game Name:
                        </label>

                        <input
                            id="editGameName"
                            type="text"
                            name="GameName"
                            value={game.GameName}
                            placeholder="Enter name"
                            onChange={handleChange}
                            className="w-full bg-[#0d0e15] border border-white/10 rounded-lg px-4 py-3 text-sm text-white placeholder:text-gray-500 outline-none focus:border-violet-500 transition-colors"
                        />
                    </div>

                    <div className="flex flex-col gap-2">
                        <label
                            htmlFor="editGamePrice"
                            className="text-sm font-medium text-gray-300"
                        >
                            Game Price:
                        </label>

                        <input
                            id="editGamePrice"
                            type="number"
                            min="0"
                            step="0.01"
                            name="GamePrice"
                            value={game.GamePrice}
                            placeholder="Enter price"
                            onChange={handleChange}
                            className="w-full bg-[#0d0e15] border border-white/10 rounded-lg px-4 py-3 text-sm text-white placeholder:text-gray-500 outline-none focus:border-violet-500 transition-colors"
                        />
                    </div>

                    <div className="flex flex-col gap-2">
                        <label
                            htmlFor="editGameCategory"
                            className="text-sm font-medium text-gray-300"
                        >
                            Game Category:
                        </label>

                        <input
                            id="editGameCategory"
                            type="text"
                            name="GameCategory"
                            value={game.GameCategory}
                            placeholder="Enter category"
                            onChange={handleChange}
                            className="w-full bg-[#0d0e15] border border-white/10 rounded-lg px-4 py-3 text-sm text-white placeholder:text-gray-500 outline-none focus:border-violet-500 transition-colors"
                        />
                    </div>

                    <div className="flex flex-col gap-2">
                        <label
                            htmlFor="editGameStock"
                            className="text-sm font-medium text-gray-300"
                        >
                            Game Stock:
                        </label>

                        <input
                            id="editGameStock"
                            type="number"
                            name="GameStock"
                            min="0"
                            step="1"
                            value={game.GameStock ?? ""}
                            placeholder="Enter stock"
                            onChange={handleChange}
                            className="w-full bg-[#0d0e15] border border-white/10 rounded-lg px-4 py-3 text-sm text-white placeholder:text-gray-500 outline-none focus:border-violet-500 transition-colors"
                        />
                    </div>

                </div>

                <div className="flex justify-end gap-3">

                    <Button
                        type="submit"
                        variant="contained"
                        disabled={loading}
                        sx={{
                            backgroundColor: "#8b5cf6",
                            color: "white",
                            textTransform: "none",
                            borderRadius: "8px",
                            padding: "10px 24px",
                            fontWeight: 600,
                            "&:hover": {
                                backgroundColor: "#7c3aed"
                            },
                            "&.Mui-disabled": {
                                backgroundColor: "#8b5cf6",
                                color: "white",
                                opacity: 0.5
                            }
                        }}
                    >
                        {loading ? "Updating game..." : "Save Changes"}
                    </Button>

                    <Button
                        onClick={onCancel}
                        type="button"
                        variant="outlined"
                        disabled={loading}
                        sx={{
                            color: "#d1d5db",
                            borderColor: "#6b7280",
                            textTransform: "none",
                            borderRadius: "8px",
                            padding: "10px 24px",
                            fontWeight: 600,
                            "&:hover": {
                                borderColor: "#9ca3af",
                                backgroundColor: "rgba(255,255,255,0.05)"
                            },
                            "&.Mui-disabled": {
                                color: "#d1d5db",
                                borderColor: "#6b7280",
                                opacity: 0.4
                            }
                        }}
                    >
                        Cancel
                    </Button>
                </div>

            </form>

        </div>
    )
}
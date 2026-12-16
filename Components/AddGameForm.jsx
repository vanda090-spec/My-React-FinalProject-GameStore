import { useAxios } from "../Services/GameStore";
import { useState } from "react";
import Button from "@mui/material/Button";

export default function AddGameForm({ onGameAdded }) {

    const [game, setGame] = useState({
        GameName: "",
        GamePrice: "",
        GameCategory: "",
        GameStock: ""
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
        const stock = Number(game.GameStock)
        setError("")

        if (game.GameName.trim() === "" || game.GamePrice === "" || price < 0 || !Number.isFinite(price) || game.GameCategory.trim() === "") {
            setError("Valid fields are required")
            return
        }
        if (game.GameStock === "" || !Number.isInteger(stock) || stock < 0) {
            setError("Game stock must be a non-negative integer")
            return
        }
        setLoading(true)
        api.post("/main/games", {
            ...game,
            GamePrice: price,
            GameStock: stock
        })
            .then(() => {
                setGame({
                    GameName: "",
                    GamePrice: "",
                    GameCategory: "",
                    GameStock: ""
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

        <div className="bg-[#151820] border border-white/10 rounded-xl p-6 mb-8">

            <h2 className="text-xl font-bold text-white mb-1">
                Add New Game
            </h2>

            <p className="text-sm text-gray-400 mb-6">
                Add a new game to your catalog.
            </p>

            <form onSubmit={handleAdd}>

                {error && (
                    <div
                        role="alert"
                        className="bg-red-500/10 border border-red-500/30
                   text-red-400 rounded-lg p-3 mb-4 text-sm"
                    >
                        {error}
                    </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">


                    <div className="flex flex-col gap-2">
                        <label
                            htmlFor="GameName"
                            className="text-sm font-medium text-gray-300"
                        >
                            Game Name:
                        </label>

                        <input
                            id="GameName"
                            type="text"
                            value={game.GameName}
                            name="GameName"
                            placeholder="Enter name"
                            onChange={handleChange}
                            className="w-full bg-[#0d0e15] border border-white/10 rounded-lg px-4 py-3 text-sm text-white placeholder:text-gray-500 outline-none focus:border-violet-500 transition-colors"
                        />
                    </div>

                    <div className="flex flex-col gap-2">
                        <label
                            htmlFor="GamePrice"
                            className="text-sm font-medium text-gray-300"
                        >
                            Game Price:
                        </label>

                        <input
                            id="GamePrice"
                            type="number"
                            value={game.GamePrice}
                            name="GamePrice"
                            min="0"
                            step="0.01"
                            placeholder="Enter price"
                            onChange={handleChange}
                            className="w-full bg-[#0d0e15] border border-white/10 rounded-lg px-4 py-3 text-sm text-white placeholder:text-gray-500 outline-none focus:border-violet-500 transition-colors"
                        />
                    </div>

                    <div className="flex flex-col gap-2">
                        <label
                            htmlFor="GameCategory"
                            className="text-sm font-medium text-gray-300"
                        >
                            Game Category:
                        </label>

                        <input
                            id="GameCategory"
                            type="text"
                            value={game.GameCategory}
                            name="GameCategory"
                            placeholder="Enter category"
                            onChange={handleChange}
                            className="w-full bg-[#0d0e15] border border-white/10 rounded-lg px-4 py-3 text-sm text-white placeholder:text-gray-500 outline-none focus:border-violet-500 transition-colors"
                        />
                    </div>

                    <div className="flex flex-col gap-2">
                        <label
                            htmlFor="GameStock"
                            className="text-sm font-medium text-gray-300"
                        >
                            Game Stock:
                        </label>

                        <input
                            id="GameStock"
                            type="number"
                            min="0"
                            step="1"
                            value={game.GameStock}
                            name="GameStock"
                            placeholder="Enter stock"
                            onChange={handleChange}
                            className="w-full bg-[#0d0e15] border border-white/10 rounded-lg px-4 py-3 text-sm text-white placeholder:text-gray-500 outline-none focus:border-violet-500 transition-colors"
                        />
                    </div>

                </div>

                <div className="flex justify-end">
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
                        {loading ? "Adding game..." : "Add Game"}
                    </Button>
                </div>

            </form>

        </div>

    )
}
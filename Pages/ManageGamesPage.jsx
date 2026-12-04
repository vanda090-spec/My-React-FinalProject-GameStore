import { useGames } from "../Hooks/useGames";
import { useState } from "react";
import AddGameForm from "../Components/AddGameForm";
import EditGameForm from "../Components/EditGameForm";
import Button from "@mui/material/Button";
import { useAxios } from "../Services/GameStore";

export default function ManageGamesPage() {

    const { games, loading, error, refreshGames } = useGames()
    const [selectedGame, setSelectedGame] = useState(null)
    const [gameToDelete, setGameToDelete] = useState(null)
    const [deleteLoading, setDeleteLoading] = useState(false)
    const [deleteError, setDeleteError] = useState("")
    const api = useAxios()

    const handleDelete = (gameID) => {

        setDeleteError("")
        setDeleteLoading(true)
        api.delete(`/main/games/${gameID}`)
            .then(() => {
                if (selectedGame?.GameID === gameID) {
                    setSelectedGame(null)
                }
                refreshGames()
                setGameToDelete(null)
            })
            .catch((error) => {
                setDeleteError(error.response?.data?.message || error.response?.data || error.message)
            })
            .finally(() => {
                setDeleteLoading(false)
            })

    }


    const allGames = games.map((g) => <div key={g.GameID}>
        <h1>Game ID:{g.GameID ?? "Unknown ID"}</h1>
        <h1>Name:{g.GameName ?? "Unknown"}</h1>
        <h1>Price:{g.GamePrice ?? "Unavailable"}</h1>
        <h1>Category:{g.GameCategory}</h1>
        <Button onClick={() => setSelectedGame(g)} disabled={deleteLoading}>Edit</Button>
        <Button onClick={() => setGameToDelete(g)} disabled={deleteLoading}>Delete</Button>
    </div>)

    return (
        <>
            <AddGameForm onGameAdded={refreshGames} />
            {selectedGame !== null && (
                <EditGameForm
                    key={selectedGame.GameID}
                    selectedGame={selectedGame}
                    onGameUpdated={refreshGames}
                    onCancel={() => setSelectedGame(null)}
                />
            )}
            {gameToDelete !== null && (
                <div>
                    {deleteError && <h3>{deleteError}</h3>}
                    <h1>Are you sure you want to delete {gameToDelete.GameName}?</h1>

                    <Button onClick={() => handleDelete(gameToDelete.GameID)} disabled={deleteLoading}>{deleteLoading ? "Deleting..." : "Confirm"}</Button>

                    <Button onClick={() => {
                        setGameToDelete(null)
                        setDeleteError("")
                    }} disabled={deleteLoading}>Cancel</Button>
                </div>
            )}
            {loading && <h1>Loading...</h1>}

            {error && <h1>{error}</h1>}

            {!loading && !error && (games.length === 0 ? <h1>No games found</h1> : allGames)}
        </>
    )
}
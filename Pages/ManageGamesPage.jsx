import { useGames } from "../Hooks/useGames";
import { useState, Fragment } from "react";
import AddGameForm from "../Components/AddGameForm";
import EditGameForm from "../Components/EditGameForm";
import Button from "@mui/material/Button";
import { useAxios } from "../Services/GameStore";
import EmptyState from "../Components/EmptyState";
import ErrorMessage from "../Components/ErrorMessage";
import LoadingSpinner from "../Components/LoadingSpinner";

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

    const allGames = games.map((g) => (
        <Fragment key={g.GameID}>
            <tr className="border-b border-border last:border-b-0
            hover:bg-background/40 transition-colors">

                <td className="px-6 py-4 font-semibold">
                    #{g.GameID ?? "Unknown ID"}
                </td>

                <td className="px-6 py-4 font-medium">
                    {g.GameName ?? "Unknown"}
                </td>

                <td className="px-6 py-4 text-primary font-semibold">
                    {g.GamePrice != null
                        ? `$${Number(g.GamePrice).toFixed(2)}`
                        : "Unavailable"}
                </td>

                <td className="px-6 py-4">
                    <span className="bg-secondary/10 text-secondary
                         text-xs font-medium px-3 py-1 rounded-full">
                        {g.GameCategory}
                    </span>
                </td>

                <td className="px-6 py-4">
                    <span className={`text-xs font-medium px-3 py-1 rounded-full whitespace-nowrap
                      ${g.GameStock == null
                            ? "bg-gray-500/10 text-gray-400"
                            : g.GameStock === 0
                                ? "bg-red-500/10 text-red-400"
                                : g.GameStock <= 10
                                    ? "bg-orange-500/10 text-orange-400"
                                    : "bg-green-500/10 text-green-400"
                        }`}>
                        {g.GameStock == null
                            ? "Unavailable"
                            : g.GameStock === 0
                                ? "Out of Stock"
                                : `${g.GameStock} in stock`
                        }
                    </span>
                </td>

                <td className="px-6 py-4">
                    <div className="flex items-center gap-2">

                        <Button
                            variant="outlined"
                            onClick={() => setSelectedGame(
                                selectedGame?.GameID === g.GameID ? null : g
                            )}
                            disabled={deleteLoading}
                            sx={{
                                color: "var(--color-primary)",
                                borderColor: "var(--color-primary)",
                                borderRadius: "8px",
                                textTransform: "none"
                            }}>
                            {selectedGame?.GameID === g.GameID ? "Close" : "Edit"}
                        </Button>

                        <Button
                            variant="outlined"
                            onClick={() => setGameToDelete(g)}
                            disabled={deleteLoading}
                            sx={{
                                color: "var(--color-danger)",
                                borderColor: "var(--color-danger)",
                                borderRadius: "8px",
                                textTransform: "none"
                            }}>
                            Delete
                        </Button>

                    </div>
                </td>
            </tr>
            {selectedGame?.GameID === g.GameID && (
                <tr>
                    <td colSpan={6} className="px-6 py-4">
                        <EditGameForm
                            key={g.GameID}
                            selectedGame={selectedGame}
                            onGameUpdated={refreshGames}
                            onCancel={() => setSelectedGame(null)}
                        />
                    </td>
                </tr>
            )}
        </Fragment>
    ))

    return (

        <main className="max-w-7xl mx-auto px-4 md:px-8 py-8">

            <div className="mb-8">

                <p className="text-secondary text-sm font-semibold
                             tracking-widest uppercase mb-3">
                    Admin Portal
                </p>

                <h1 className="text-3xl md:text-5xl font-bold">
                    Manage <span className="text-primary">Games</span>
                </h1>

                <p className="text-muted mt-3">
                    Add, edit and manage your game catalog.
                </p>

            </div>

            {!loading && !error && (
                <div className="bg-surface border border-border
                     rounded-xl p-6 mb-8 max-w-xs">

                    <p className="text-muted text-sm font-medium">
                        Total Games
                    </p>

                    <h2 className="text-primary text-3xl font-bold mt-2">
                        {games.length}
                    </h2>

                </div>
            )}

            <AddGameForm onGameAdded={refreshGames} />


            {gameToDelete !== null && (

                <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">

                    <div
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="delete-dialog-title"
                        className="bg-surface border border-border
                         rounded-xl p-6 w-full max-w-md shadow-2xl"
                    >

                        {deleteError && (
                            <div
                                role="alert"
                                className="bg-red-500/10 border border-red-500/30
                                text-red-400 rounded-lg p-3 mb-4 text-sm"
                            >
                                {deleteError}
                            </div>
                        )}

                        <h2
                            id="delete-dialog-title"
                            className="text-xl font-bold mb-3"
                        >
                            Delete Game
                        </h2>

                        <p className="text-muted text-sm mb-2">
                            Are you sure you want to delete{" "}
                            <span className="text-white font-semibold">
                                {gameToDelete.GameName}
                            </span>
                            ?
                        </p>

                        <p className="text-danger text-sm mb-6">
                            This action cannot be undone.
                        </p>

                        <div className="flex justify-end gap-3">

                            <Button
                                variant="contained"
                                onClick={() => handleDelete(gameToDelete.GameID)}
                                disabled={deleteLoading}
                                sx={{
                                    backgroundColor: "var(--color-danger)",
                                    color: "white",
                                    textTransform: "none",
                                    borderRadius: "8px",
                                    padding: "10px 24px",
                                    fontWeight: 600,
                                    "&:hover": {
                                        backgroundColor: "#dc2626"
                                    },
                                    "&.Mui-disabled": {
                                        backgroundColor: "var(--color-danger)",
                                        color: "white",
                                        opacity: 0.5
                                    }
                                }}
                            >
                                {deleteLoading ? "Deleting..." : "Delete Game"}
                            </Button>

                            <Button
                                variant="outlined"
                                onClick={() => {
                                    setGameToDelete(null)
                                    setDeleteError("")
                                }}
                                disabled={deleteLoading}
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

                    </div>

                </div>
            )}

            {loading && (
                <LoadingSpinner
                    message="Loading games..."
                    compact={true}
                />
            )}

            {error && (
                <ErrorMessage
                    title="Failed to load games"
                    message={error}
                    compact={true}
                />
            )}

            {!loading && !error && (
                games.length === 0 ? (
                    <div className="mt-8">
                        <EmptyState
                            title="No games found"
                            message="Add your first game to get started."
                        />
                    </div>
                ) : (
                    <div className="overflow-x-auto bg-surface
                        border border-border rounded-xl mt-8">

                        <table className="w-full text-left text-sm min-w-[850px]">
                            <thead className="bg-background text-muted">
                                <tr className="border-b border-border">
                                    <th className="px-6 py-4 font-medium">Game ID</th>
                                    <th className="px-6 py-4 font-medium">Game Name</th>
                                    <th className="px-6 py-4 font-medium">Price</th>
                                    <th className="px-6 py-4 font-medium">Category</th>
                                    <th className="px-6 py-4 font-medium">Stock</th>
                                    <th className="px-6 py-4 font-medium">Actions</th>
                                </tr>
                            </thead>

                            <tbody>
                                {allGames}
                            </tbody>
                        </table>

                    </div>
                )
            )}

        </main>
    )
}
import { useGames } from "../Hooks/useGames";
import AddGameForm from "../Components/AddGameForm";

export default function ManageGamesPage() {

    const { games, loading, error, refreshGames } = useGames()


    const allGames = games.map((g) => <div key={g.GameID}>
        <h1>Game ID:{g.GameID ?? "Unknown ID"}</h1>
        <h1>Name:{g.GameName ?? "Unknown"}</h1>
        <h1>Price:{g.GamePrice ?? "Unavailable"}</h1>
        <h1>Category:{g.GameCategory}</h1>
    </div>)

    return (
        <>
            <AddGameForm onGameAdded={refreshGames} />

            {loading && <h1>Loading...</h1>}

            {error && <h1>{error}</h1>}

            {!loading && !error && (games.length === 0? <h1>No games found</h1>: allGames)}
        </>
    )
}
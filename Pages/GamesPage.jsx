import { useGames } from '../Hooks/useGames.jsx';


export default function GamesPage() {

    const { games, loading, error } = useGames()

    if (loading) {
        return <h1>Loading page....</h1>
    }
    if (error) {
        return <h1>{error}</h1>
    }
    if (games.length === 0) {
        return <h1>No games found</h1>
    }
    return (
        <div>
            {games.map((u) => (
                <h1 key={u.GameID}>
                    Game:{u.GameName} Price:{u.GamePrice}$ Category:{u.GameCategory}</h1>
            ))}

        </div>
    )
}


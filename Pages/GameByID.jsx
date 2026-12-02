import { useParams } from 'react-router-dom';
import { useGameById } from '../Hooks/useGameById';

export default function GamesById() {
    const { id } = useParams();
    const { game, loading, error } = useGameById(id)

    if (loading) {
        return <h1>Loading...</h1>
    }
    if (error) {
        return <h1>{error}</h1>
    }
    if (game === null) {
        return <h1>Game not found</h1>
    }

    return (
        <>
            <div>
                 <h1>Game Name:{game.GameName}</h1>
                 <h1>Game Price:{game.GamePrice}$</h1>
                 <h1>Game Category:{game.GameCategory}</h1>
            </div>
        </>
    )
}


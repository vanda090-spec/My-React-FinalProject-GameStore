import { useParams } from 'react-router-dom';

export default function GamesById() {
     const { id } = useParams();
    return (
        <h1>Game ID:{Number(id)}</h1>
    );
}


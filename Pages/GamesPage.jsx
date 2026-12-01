import { useEffect } from 'react';
import { useAxios } from '../Services/GameStore.jsx';


export default function GamesPage() {

    const api=useAxios()

    useEffect(()=>{
        api.get("/main/games")
        .then((respone)=>{
            console.log(respone.data.games)
        })
        .catch((error)=>{
            console.log(error.message)
        })
    },[api])
    return (
        <h1>Game Page</h1>
    );
}


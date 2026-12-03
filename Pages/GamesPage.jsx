import { useGames } from '../Hooks/useGames.jsx';
import { Link } from "react-router-dom";
import { useState } from 'react';
import Pagination from '../Components/Pagination.jsx';


export default function GamesPage() {

    const { games, loading, error } = useGames()
    const [search, setSearch] = useState("")
    const [category, setCategory] = useState("")
    const [currentPage, setCurrentPage] = useState(1)
    const gamesPerPage = 3


    if (loading) {
        return <h1>Loading page....</h1>
    }
    if (error) {
        return <h1>{error}</h1>
    }
    if (games.length === 0) {
        return <h1>No games found</h1>
    }
    const filteredGames = games.filter((g) => g.GameName.toLowerCase().includes(search.toLowerCase()) && (category === "" || g.GameCategory === category))
    const totalPage = Math.ceil(filteredGames.length / gamesPerPage)
    const startIndex = (currentPage - 1) * gamesPerPage
    const endIndex = startIndex + gamesPerPage
    const paginationGames = filteredGames.slice(startIndex, endIndex)

    return (
        <div>
            {filteredGames.length === 0 && <h1>No matching games found</h1>}

            <input type="text" name="search" value={search} placeholder='Enter game name' onChange={(e) => {
                setSearch(e.target.value)
                setCurrentPage(1)
            }}></input>
            <select value={category} onChange={(e) => {
                setCategory(e.target.value)
                setCurrentPage(1)
            }}>
                <option value="">All Categories</option>
                <option value="Survival">Survival</option>
                <option value="Action">Action</option>
                <option value="MMORPG">MMORPG</option>
            </select>

            {paginationGames.map((u) => (
                <h1 key={u.GameID}>
                    Game:<Link to={`/games/${u.GameID}`}>{u.GameName}</Link> Price:{u.GamePrice}$ Category:{u.GameCategory}</h1>
            ))}
            {totalPage > 1 && (
                <Pagination

                    currentPage={currentPage}
                    totalPage={totalPage}
                    setCurrentPage={setCurrentPage}>

                </Pagination>)
            }
        </div>
    )
}


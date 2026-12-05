import { useGames } from '../Hooks/useGames.jsx';
import { useState, useMemo } from 'react';
import Pagination from '../Components/Pagination.jsx';
import GameCard from "../Components/GameCard.jsx";



export default function GamesPage() {

    const { games, loading, error } = useGames()
    const [search, setSearch] = useState("")
    const [category, setCategory] = useState("")
    const [currentPage, setCurrentPage] = useState(1)
    const gamesPerPage = 3

    const categories = useMemo(() => {
        return [...new Set(games.map((g) => g.GameCategory))]
    }, [games])
    const filteredGames = useMemo(() => {
        return games.filter((g) => g.GameName.toLowerCase().includes(search.toLowerCase()) && (category === "" || g.GameCategory === category))
    }, [games, search, category])

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center
            min-h-[50vh] gap-4">

                <div className="w-10 h-10 border-4 border-border
                border-t-primary rounded-full animate-spin">
                </div>

                <p className="text-muted">
                    Loading games...
                </p>

            </div>
        )
    }
    if (error) {
        return (
            <div className="flex flex-col items-center justify-center
            min-h-[50vh] gap-4 px-4">

                <div className="bg-danger/10 border border-danger/30
                rounded-xl p-6 text-center max-w-md w-full">

                    <h2 className="text-danger text-xl font-bold mb-2">
                        Something went wrong
                    </h2>

                    <p className="text-muted text-sm">
                        {error}
                    </p>

                </div>
            </div>
        )
    }
    if (games.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center
            min-h-[50vh] gap-3">

                <h2 className="text-2xl font-bold">
                    No games available
                </h2>

                <p className="text-muted">
                    Check back later for new games.
                </p>

            </div>
        )
    }
    const totalPage = Math.ceil(filteredGames.length / gamesPerPage)
    const startIndex = (currentPage - 1) * gamesPerPage
    const endIndex = startIndex + gamesPerPage
    const paginationGames = filteredGames.slice(startIndex, endIndex)

    return (
        <main className="max-w-7xl mx-auto px-4 md:px-8 py-8">
            <div className="mb-8">

                <p className="text-secondary text-sm font-semibold
                     tracking-widest uppercase mb-3">
                    Explore Our Collection
                </p>

                <h1 className="text-3xl md:text-5xl font-bold">
                    Discover <span className="text-primary">Games</span>
                </h1>

                <p className="text-muted mt-3">
                    Find your next favorite game.
                </p>

            </div>

            <div className="flex flex-col md:flex-row gap-4 mb-8">
                <input type="text" name="search" value={search} placeholder='Enter game name' onChange={(e) => {
                    setSearch(e.target.value)
                    setCurrentPage(1)
                }} className="flex-1 bg-surface border border-border
                    rounded-lg px-4 py-3 outline-none
                    focus:border-primary transition-colors"></input>
                <select value={category} onChange={(e) => {
                    setCategory(e.target.value)
                    setCurrentPage(1)
                }} className="bg-surface border border-border
                    rounded-lg px-4 py-3 outline-none
                    focus:border-primary transition-colors">
                    <option value="">All Categories</option>
                    {categories.map((c) => (
                        <option key={c} value={c}>{c}</option>
                    ))}
                </select>
            </div>

            <p className="text-muted text-sm mb-4">
                Showing {paginationGames.length} of {filteredGames.length} games
            </p>

            {filteredGames.length === 0 && (
                <div className="bg-surface border border-border
                     rounded-xl p-12 text-center">

                    <h2 className="text-xl font-bold mb-2">
                        No matching games found
                    </h2>

                    <p className="text-muted text-sm">
                        Try a different search or category.
                    </p>

                </div>
            )}


            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {paginationGames.map((g) => (
                    <GameCard key={g.GameID} game={g} />
                ))}
            </div>
            {totalPage > 1 && (
                <Pagination

                    currentPage={currentPage}
                    totalPage={totalPage}
                    setCurrentPage={setCurrentPage}>

                </Pagination>)
            }
        </main>
    )
}


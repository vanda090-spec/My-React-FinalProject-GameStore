import { useLocation, Link } from "react-router-dom";
import { useGames } from "../Hooks/useGames";
import GameCard from "../Components/GameCard";

export default function HomePage() {
    const location = useLocation()
    const { games, loading, error } = useGames()

    const featuredGames = games.slice(0, 3)

    return (
        <main className="max-w-7xl mx-auto px-4 md:px-8 py-8">

            {location.state?.message && (
                <div className="bg-success/10 border border-success/30
                                text-success rounded-lg px-4 py-3 mb-6 text-sm font-medium">
                    {location.state.message}
                </div>
            )}

            <section className="bg-surface border border-border
                      rounded-2xl px-6 md:px-12 py-16 md:py-24
                     bg-[radial-gradient(ellipse_at_top_right,#8B5CF640,transparent_65%)]">

                <p className="text-secondary text-sm font-semibold
                    tracking-widest uppercase mb-4">
                    Welcome to GameStore
                </p>

                <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                    Your Next Adventure
                    <span className="block text-primary">
                        Starts Here.
                    </span>
                </h1>
                <p className="text-muted text-lg max-w-xl mt-6">
                    Discover new worlds, explore your favorite games
                    and build your ultimate gaming collection.
                </p>

                <Link
                    to="/games"
                    className="inline-block bg-primary text-white
                     px-8 py-3 rounded-lg font-semibold mt-8
                    hover:bg-primary/80 transition-colors duration-200"
                >
                    Explore Games
                </Link>
            </section>

            <section className="mt-12">

                <div className="flex items-center justify-between mb-6">

                    <h2 className="text-2xl font-bold">
                        Featured Games
                    </h2>

                    <Link to="/games" className="text-primary text-sm
                              font-medium hover:text-secondary transition-colors">
                        View All
                    </Link>
                </div >

                {loading && (
                    <div className="bg-surface border border-border
                    rounded-xl p-10 text-center">

                        <h3 className="text-primary font-semibold mb-2">
                            Loading games...
                        </h3>

                        <p className="text-muted text-sm">
                            Please wait while we load our featured games.
                        </p>

                    </div>
                )}

                {error && (
                    <div className="bg-danger/10 border border-danger/30
                    rounded-xl p-10 text-center">

                        <h3 className="text-danger font-semibold mb-2">
                            Failed to load games
                        </h3>

                        <p className="text-danger text-sm">
                            {error}
                        </p>

                    </div>
                )}

                {!loading && !error && featuredGames.length === 0 && (
                    <div className="bg-surface border border-border
                    rounded-xl p-10 text-center">

                        <h3 className="font-semibold mb-2">
                            No games available
                        </h3>

                        <p className="text-muted text-sm">
                            Check back later for new games.
                        </p>

                    </div>
                )}

                {!loading && !error && featuredGames.length > 0 && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {featuredGames.map((g) => (
                            <GameCard key={g.GameID} game={g} />
                        ))}
                    </div>
                )}
            </section>
        </main>
    );
}


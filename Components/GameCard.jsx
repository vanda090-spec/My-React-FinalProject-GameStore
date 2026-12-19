import { Link } from "react-router-dom";
import { getGameImage } from "../utils/getGameImage";

export default function GameCard({ game }) {

    const isPriceUnavailable = !Number.isFinite(game.GamePrice) || game.GamePrice < 0

    return (
        <article className="bg-surface border border-border
                rounded-xl overflow-hidden hover:border-primary/60
                transition-all duration-300 hover:-translate-y-1">
            <img className="w-full aspect-[3/4] object-cover"
                src={getGameImage(game.GameName)}
                alt={game.GameName}
                onError={(e) => {
                    if (!e.currentTarget.src.endsWith("/GamesPic/default.jpg")) {
                        e.currentTarget.src = "/GamesPic/default.jpg"
                    }
                }}
            />
            <div className="p-5">

                <p className="text-secondary text-xs font-medium uppercase tracking-wider">
                    {game.GameCategory}
                </p>

                <h2 className="text-xl font-bold mt-2">
                    {game.GameName}
                </h2>

                <p className="text-lg font-semibold mt-3">
                   {isPriceUnavailable ? "Price unavailable" : `$${game.GamePrice.toFixed(2)}`}
                </p>
                
                <p className={`text-sm font-medium mt-2
                         ${game.GameStock == null
                        ? "text-gray-400"
                        : game.GameStock === 0
                            ? "text-red-400"
                            : game.GameStock <= 10
                                ? "text-orange-400"
                                : "text-green-400"
                    }`}>
                    {game.GameStock == null
                        ? "Stock unavailable"
                        : game.GameStock === 0
                            ? "Out of Stock"
                            : game.GameStock <= 10
                                ? `Only ${game.GameStock} left`
                                : "In Stock"
                    }
                </p>

                <Link
                    to={`/games/${game.GameID}`}
                    className="block text-center border border-primary
                             text-primary rounded-lg py-2 mt-4 font-medium
                             hover:bg-primary hover:text-white
                             transition-colors duration-200"
                >
                    View Game
                </Link>

            </div>
        </article>
    )
}
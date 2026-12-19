import { useParams, Link } from 'react-router-dom';
import { useGameById } from '../Hooks/useGameById';
import { useCart } from '../Context/CartContext';
import { useAuth } from '../Context/AuthContext';
import Button from "@mui/material/Button";
import { getGameImage } from "../utils/getGameImage";
import LoadingSpinner from "../Components/LoadingSpinner.jsx";
import ErrorMessage from "../Components/ErrorMessage.jsx";
import EmptyState from "../Components/EmptyState.jsx";

export default function GamesById() {
    const { id } = useParams();
    const { game, loading, error } = useGameById(id)
    const { cart, addToCart, removeFromCart, updateQuantity, getTotalPrice, checkoutLoading } = useCart()
    const { token, role } = useAuth()


    if (loading) {
        return <LoadingSpinner message="Loading game details..." />
    }
    if (error) {
        return <ErrorMessage message={error} />
    }
    if (game === null) {
        return (
            <main className="max-w-7xl mx-auto px-4 md:px-8 py-8">
                <EmptyState
                    title="Game not found"
                    message="The requested game does not exist."
                />
            </main>
        )
    }
    const isPriceUnavailable = !Number.isFinite(game.GamePrice) || game.GamePrice < 0
    const hasInvalidPrice = cart.some((g) => !Number.isFinite(g.GamePrice) || g.GamePrice < 0)
    const quantity = cart.find((c) => c.GameID === game.GameID)?.quantity ?? 0
    const stock = game.GameStock ?? 0
    const isOutOfStock = stock === 0
    const isStockLimitReached = quantity >= stock
    return (

        <main className="max-w-7xl mx-auto px-4 md:px-8 py-8">
            <Link to="/games"
                className="inline-block text-primary text-sm font-medium
                hover:text-secondary transition-colors mb-8">

                Back to Games

            </Link>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <img
                    className="w-full max-w-sm mx-auto aspect-[3/4]
                     object-cover rounded-xl border border-border"
                    src={getGameImage(game.GameName)}
                    alt={game.GameName}
                    onError={(e) => {
                        if (!e.currentTarget.src.endsWith("/GamesPic/default.jpg")) {
                            e.currentTarget.src = "/GamesPic/default.jpg"
                        }
                    }}
                />
                <div className="bg-surface border border-border rounded-xl p-6 md:p-8">
                    <p className="text-secondary text-sm font-semibold
                         uppercase tracking-wider mb-3">
                        {game.GameCategory}
                    </p>

                    <h1 className="text-3xl md:text-5xl font-bold">
                        {game.GameName}
                    </h1>

                    <p className="text-primary text-3xl font-bold mt-6">
                        {isPriceUnavailable ? "Price unavailable" : `$${game.GamePrice.toFixed(2)}`}
                    </p>
                    <p className={`text-sm font-medium mt-3 mb-6
                        ${game.GameStock == null
                            ? "text-gray-400"
                            : isOutOfStock
                                ? "text-red-400"
                                : stock <= 10
                                    ? "text-orange-400"
                                    : "text-green-400"
                        }`}>
                        {game.GameStock == null
                            ? "Stock unavailable"
                            : isOutOfStock
                                ? "Out of Stock"
                                : stock <= 10
                                    ? `Only ${stock} left`
                                    : "In Stock"
                        }
                    </p>

                    {token && role === "customer" && (
                        <>
                            <div className="bg-background border border-border rounded-xl p-5 mb-6 space-y-4">

                                <div className="flex items-center justify-between">
                                    <p className="text-muted">Quantity</p>
                                    <p className="font-bold">{quantity}</p>
                                </div>

                                <div className="flex items-center justify-between">
                                    <p className="text-muted">Total cart price</p>
                                    <p className="text-primary text-xl font-bold">
                                        {hasInvalidPrice ? "Unavailable" : `$${getTotalPrice().toFixed(2)}`}
                                    </p>
                                </div>

                            </div>

                            <div className="flex items-stretch gap-3 mb-3">
                                <Button
                                    disabled={checkoutLoading || isStockLimitReached || isPriceUnavailable}
                                    onClick={() => addToCart(game)}
                                    variant="contained"
                                    sx={{
                                        backgroundColor: "var(--color-primary)",
                                        color: "white",
                                        borderRadius: "8px",
                                        textTransform: "none",
                                        padding: "12px 24px",
                                        flex: 1,
                                        "&:hover": {
                                            backgroundColor: "var(--color-primary)",
                                            opacity: 0.85
                                        },
                                        "&.Mui-disabled": {
                                            backgroundColor: "var(--color-border)",
                                            color: "var(--color-muted)",
                                            opacity: 0.5
                                        }
                                    }}
                                >
                                    {isPriceUnavailable
                                        ? "Price unavailable"
                                        : game.GameStock == null
                                            ? "Stock unavailable"
                                            : isOutOfStock
                                                ? "Out of Stock"
                                                : isStockLimitReached
                                                    ? "Stock limit reached"
                                                    : "Add to Cart +"
                                    }

                                </Button>

                                <Button
                                    disabled={checkoutLoading || quantity === 0}
                                    onClick={() => updateQuantity(game.GameID, quantity - 1)}
                                    variant="outlined"
                                    sx={{
                                        color: "var(--color-primary)",
                                        borderColor: "var(--color-primary)",
                                        borderRadius: "8px",
                                        minWidth: "48px",
                                        "&:hover": {
                                            backgroundColor: "var(--color-primary)",
                                            color: "white",
                                            borderColor: "var(--color-primary)"
                                        },
                                        "&.Mui-disabled": {
                                            color: "var(--color-muted)",
                                            borderColor: "var(--color-border)",
                                            opacity: 0.5
                                        }
                                    }}
                                >
                                    -
                                </Button>
                            </div>

                            <Button
                                disabled={checkoutLoading || quantity === 0}
                                onClick={() => removeFromCart(game.GameID)}
                                variant="outlined"
                                fullWidth
                                sx={{
                                    color: "var(--color-danger)",
                                    borderColor: "var(--color-danger)",
                                    borderRadius: "8px",
                                    textTransform: "none",
                                    padding: "10px 20px",

                                    "&:hover": {
                                        backgroundColor: "var(--color-danger)",
                                        color: "white",
                                        borderColor: "var(--color-danger)"
                                    },

                                    "&.Mui-disabled": {
                                        color: "var(--color-muted)",
                                        borderColor: "var(--color-border)",
                                        opacity: 0.5
                                    }
                                }}
                            >
                                Remove from Cart
                            </Button>
                            {quantity > 0 && (
                                <Link
                                    to="/cart"
                                    className="block text-center border border-primary
                                     text-primary rounded-lg py-3 mt-3 font-medium
                                     hover:bg-primary hover:text-white transition-colors"
                                >
                                    Go to Cart
                                </Link>
                            )}
                        </>
                    )}
                    {token && (role === "admin" || role === "employee") && (
                        <div className="bg-background border border-border  rounded-lg p-4">

                            <p className="text-muted text-sm">
                                Only customers can add games to their cart.
                            </p>

                        </div>
                    )}

                    {(!token || !role) && (
                        <div className="bg-background border border-border rounded-lg p-4">

                            <p className="text-muted text-sm mb-4">
                                Please log in to add games to your cart.
                            </p>

                            <Link to="/login" className="block text-center bg-primary text-white rounded-lg py-3 font-medium hover:bg-primary/80 transition-colors">
                                Login
                            </Link>

                        </div>
                    )}
                </div>
            </div>
        </main>
    )
}


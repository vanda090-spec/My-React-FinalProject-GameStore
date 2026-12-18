import { useCart } from "../Context/CartContext";
import { Button } from '@mui/material';
import { useAxios } from "../Services/GameStore";
import { useState, useEffect } from "react";
import { getGameImage } from "../utils/getGameImage";
import { Link } from "react-router-dom";

export default function CartPage() {
    const { cart, removeFromCart, updateQuantity, getTotalPrice, clearCart, refreshCartStock, checkoutLoading, setCheckoutLoading } = useCart()
    const api = useAxios()
    const [error, setError] = useState("")
    const [success, setSuccess] = useState("")
    const [stockLoading, setStockLoading] = useState(true)
    const [stockError, setStockError] = useState("")
    const [stockRefresh, setStockRefresh] = useState(0)


    const hasInvalidStock = cart.some((g) => !Number.isInteger(g.GameStock) || g.quantity > g.GameStock)
    const hasInvalidPrice = cart.some((g) => !Number.isFinite(g.GamePrice) || g.GamePrice < 0)

    useEffect(() => {
        if (cart.length === 0 || checkoutLoading) return

        let active = true
        setStockLoading(true)
        setStockError("")

        api.get("/main/games")
            .then((response) => {
                if (active) {
                    refreshCartStock(response.data.games)
                }
            })
            .catch(() => {
                if (active) {
                    setStockError("Unable to refresh stock. Please try again.")
                }
            })
            .finally(() => {
                if (active) {
                    setStockLoading(false)
                }
            })

        return () => {
            active = false
        }
    }, [api, cart.length, refreshCartStock, checkoutLoading, stockRefresh])

    const handleCheckout = () => {

        if (checkoutLoading || stockLoading || stockError || cart.length === 0 || hasInvalidStock || hasInvalidPrice) {
            return
        }

        setCheckoutLoading(true)
        setError("")
        setSuccess("")

        const items = cart.map((g) => ({
            GameID: g.GameID,
            OrderCount: g.quantity
        }))


        api.post('/main/orders/checkout', { items })
            .then((response) => {
                setSuccess(response?.data?.message)
                clearCart()
            })
            .catch((error) => {

                const message =
                    error.response?.data?.message ||
                    error.message

                setError(message)

                if (error.response?.status === 409 ||
                    error.response?.status === 404) {

                    return api.get('/main/games')
                        .then((response) => {
                            refreshCartStock(response.data.games)
                        })
                        .catch(() => {
                            setError(
                                `${message}. Unable to refresh stock. Please try again.`
                            )
                        })
                }
            })
            .finally(() => setCheckoutLoading(false))
    }

    if (cart.length === 0) {
        return (
            <main className="max-w-7xl mx-auto px-4 md:px-8 py-8">

                {success && (
                    <div className="bg-success/10 border border-success/30
                    text-success rounded-lg p-4 mb-6"
                        role="status">
                        {success}
                    </div>
                )}

                <div className="bg-surface border border-border
                rounded-xl text-center py-16 px-6">

                    <h1 className="text-2xl font-bold">
                        Your cart is empty
                    </h1>

                    <p className="text-muted mt-3">
                        Explore our collection and find your next game.
                    </p>

                    <Link to="/games"
                        className="inline-block bg-primary text-white
                    rounded-lg px-6 py-3 mt-6 font-medium
                    hover:bg-primary/80 transition-colors">
                        Browse Games
                    </Link>

                </div>
            </main>
        )
    }

    const quantityButtonStyle = {
        color: "var(--color-primary)",
        borderColor: "var(--color-primary)",
        borderRadius: "8px",
        minWidth: "40px",

        "&:hover": {
            backgroundColor: "var(--color-primary)",
            color: "white",
            borderColor: "var(--color-primary)"
        },

        "&.Mui-disabled": {
            color: "var(--color-muted)",
            borderColor: "var(--color-border)"
        }
    }

    return (
        <main className="max-w-7xl mx-auto px-4 md:px-8 py-8">

            <div className="mb-8">

                <p className="text-secondary text-sm font-semibold
            tracking-widest uppercase mb-3">
                    Your Collection
                </p>

                <h1 className="text-3xl md:text-5xl font-bold">
                    Shopping <span className="text-primary">Cart</span>
                </h1>

                <p className="text-muted mt-3">
                    Review your games before checkout.
                </p>

            </div>

            {error && (
                <div className="bg-danger/10 border border-danger/30
        text-danger rounded-lg p-4 mb-6 text-sm"
                    role="alert">
                    {error}
                </div>
            )}

            {cart.map((g) => {

                const stock = g.GameStock
                const isStockUnavailable = !Number.isInteger(stock) || stock < 0
                const isOutOfStock = stock === 0
                const isStockLimitReached = g.quantity >= stock
                const isOverStock = g.quantity > stock
                const isPriceUnavailable = !Number.isFinite(g.GamePrice) || g.GamePrice < 0

                return <div key={g.GameID}
                    className="bg-surface border border-border
                    rounded-xl p-4 md:p-6 mb-4
                    flex flex-col sm:flex-row gap-6">


                    <img
                        className="w-28 aspect-[3/4] object-cover
                     rounded-lg border border-border"
                        src={getGameImage(g.GameName)}
                        alt={g.GameName}
                        onError={(e) => {
                            if (!e.currentTarget.src.endsWith("/GamesPic/default.jpg")) {
                                e.currentTarget.src = "/GamesPic/default.jpg"
                            }
                        }}
                    />
                    <div className="flex-1">
                        <h2 className="text-xl font-bold">
                            {g.GameName}
                        </h2>

                        <p className="text-muted text-sm mt-2">
                            Unit price: {isPriceUnavailable ? "Unavailable" : `$${g.GamePrice.toFixed(2)}`}
                        </p>

                        <p className="text-primary text-lg font-semibold mt-2">
                            Item Total: {isPriceUnavailable ? "Unavailable" : `$${(g.GamePrice * g.quantity).toFixed(2)}`}
                        </p>

                        <div className="flex items-center gap-3 mt-4">

                            <span className="text-muted text-sm">
                                Quantity:
                            </span>

                            <Button
                                disabled={checkoutLoading}
                                variant="outlined"
                                sx={quantityButtonStyle}
                                onClick={() => updateQuantity(g.GameID, g.quantity - 1)}
                            >
                                -
                            </Button>

                            <span className="font-semibold">
                                {g.quantity}
                            </span>

                            <Button
                                disabled={checkoutLoading || stockLoading || Boolean(stockError) || isStockUnavailable || isStockLimitReached}
                                variant="outlined"
                                sx={quantityButtonStyle}
                                onClick={() => updateQuantity(g.GameID, g.quantity + 1)}
                            >
                                +
                            </Button>

                        </div>

                        <p className={`text-sm font-medium mt-3
                            ${isStockUnavailable
                                ? "text-gray-400"
                                : isOutOfStock || isOverStock
                                    ? "text-red-400"
                                    : isStockLimitReached || stock <= 10
                                        ? "text-orange-400"
                                        : "text-green-400"
                            }`}>
                            {isStockUnavailable
                                ? "Stock unavailable"
                                : isOutOfStock
                                    ? "Out of Stock"
                                    : isOverStock
                                        ? `Quantity exceeds available stock (${stock})`
                                        : isStockLimitReached
                                            ? "Stock limit reached"
                                            : stock <= 10
                                                ? `Only ${stock} left`
                                                : "In Stock"
                            }
                        </p>

                        <div className="mt-3">
                            <Button
                                disabled={checkoutLoading}
                                onClick={() => removeFromCart(g.GameID)}
                                sx={{
                                    color: "var(--color-danger)",
                                    textTransform: "none",
                                    borderRadius: "8px",
                                    padding: "6px 12px",

                                    "&:hover": {
                                        backgroundColor: "#EF444410"
                                    },

                                    "&.Mui-disabled": {
                                        color: "var(--color-muted)"
                                    }
                                }}
                            >
                                Remove
                            </Button>
                        </div>

                    </div>
                </div>

            })}

            <div className="bg-surface border border-border
                 rounded-xl p-6 mt-8">

                <h2 className="text-2xl font-bold mb-6">
                    Order Summary
                </h2>

                <div className="flex items-center justify-between">
                    <span className="text-muted">
                        Total Items
                    </span>

                    <span className="font-semibold">
                        {cart.reduce((sum, g) => sum + g.quantity, 0)}
                    </span>
                </div>

                <div className="border-t border-border my-4"></div>

                <div className="flex items-center justify-between">
                    <span className="text-lg font-semibold">
                        Total Price
                    </span>

                    <span className="text-primary text-2xl font-bold">
                        {hasInvalidPrice ? "Unavailable" : `$${getTotalPrice().toFixed(2)}`}
                    </span>
                </div>

                {hasInvalidStock && (
                    <div role="alert" className="bg-danger/10 border border-danger/30 text-danger rounded-lg p-4 mt-4 text-sm">
                        Some games exceed available stock or have unavailable stock information. Please adjust your cart before checkout.
                    </div>
                )}

                {hasInvalidPrice && (
                    <div role="alert" className="bg-danger/10 border border-danger/30 text-danger rounded-lg p-4 mt-4 text-sm">
                        Some game prices are unavailable. Please refresh your cart.
                    </div>
                )}

                <div className="flex flex-col sm:flex-row gap-3 mt-6">

                    {stockError && (
                        <p role="alert" className="text-danger text-sm mt-4">
                            {stockError}
                        </p>
                    )}

                    <Button
                        variant="outlined"
                        disabled={checkoutLoading || stockLoading}
                        onClick={() => {
                            setError("")
                            setStockLoading(true)
                            setStockRefresh(prev => prev + 1)
                        }}
                        sx={{
                            color: "var(--color-secondary)",
                            borderColor: "var(--color-secondary)",
                            borderRadius: "8px",
                            textTransform: "none",

                        }}
                    >
                        {stockLoading ? "Refreshing Cart..." : "Refresh Cart"}
                    </Button>

                    <Button
                        disabled={checkoutLoading}
                        onClick={() => clearCart()}
                        variant="outlined"
                        sx={{
                            color: "var(--color-danger)",
                            borderColor: "var(--color-danger)",
                            borderRadius: "8px",
                            textTransform: "none",
                            padding: "12px 24px",

                            "&:hover": {
                                backgroundColor: "#EF444410",
                                borderColor: "var(--color-danger)"
                            },

                            "&.Mui-disabled": {
                                color: "var(--color-muted)",
                                borderColor: "var(--color-border)"
                            }
                        }}
                    >
                        Clear Cart
                    </Button>

                    <Button
                        disabled={checkoutLoading || stockLoading || Boolean(stockError) || hasInvalidStock || hasInvalidPrice}
                        onClick={handleCheckout}
                        variant="contained"
                        sx={{
                            flex: 1,
                            backgroundColor: "var(--color-primary)",
                            color: "white",
                            borderRadius: "8px",
                            textTransform: "none",
                            padding: "12px",
                            fontWeight: 600,

                            "&:hover": {
                                backgroundColor: "var(--color-primary)",
                                opacity: 0.85
                            },

                            "&.Mui-disabled": {
                                backgroundColor: "var(--color-border)",
                                color: "var(--color-muted)"
                            }
                        }}
                    >
                        {checkoutLoading ? "Processing..." : "Checkout"}
                    </Button>
                </div>
                <Link
                    to="/games"
                    className="block text-center text-primary mt-4
                    text-sm font-medium hover:text-secondary transition-colors"
                >
                    Continue Shopping
                </Link>
            </div>

        </main>
    )
}
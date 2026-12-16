import { useOrders } from "../Hooks/useOrders";
import { getGameImage } from "../utils/getGameImage";
import LoadingSpinner from "../Components/LoadingSpinner";
import { Link } from "react-router-dom";
import ErrorMessage from "../Components/ErrorMessage";
import { useState, useMemo } from "react";

export default function OrdersPage() {

    const { orders, loading, error } = useOrders()
    const [search, setSearch] = useState("")
    const filteredOrders = useMemo(() => {
        return orders.filter((o) =>
            (o.Game?.GameName ?? "Unknown game")
                .toLowerCase()
                .includes(search.trim().toLowerCase())
        )
    }, [orders, search])

    if (loading) {
        return <LoadingSpinner message="Loading your orders..." />
    }

    if (error) {
        return (
            <ErrorMessage
                title="Unable to load orders"
                message={error}
            />
        )
    }

    if (orders.length === 0) {
        return (
            <main className="max-w-7xl mx-auto px-4 md:px-8 py-8">
                <div className="bg-surface border border-border
                rounded-xl p-12 text-center">

                    <h2 className="text-2xl font-bold">
                        No orders yet
                    </h2>

                    <p className="text-muted mt-3">
                        Your purchased games will appear here.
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

    const allOrders = filteredOrders.map((o) => (
        <div key={o.OrderID}
            className="bg-surface border border-border
            rounded-xl p-4 md:p-6 mb-4
            flex flex-col sm:flex-row gap-6">


            <img
                className="w-24 aspect-[3/4] object-cover
                    rounded-lg border border-border"
                src={getGameImage(o.Game?.GameName ?? "default")}
                alt={o.Game?.GameName ?? "Unknown game"}
                onError={(e) => {
                    if (!e.currentTarget.src.endsWith("/GamesPic/default.jpg")) {
                        e.currentTarget.src = "/GamesPic/default.jpg"
                    }
                }}
            />


            <div className="flex-1">

                <h2 className="text-xl font-bold">
                    {o.Game?.GameName ?? "Unknown game"}
                </h2>

                <p className="text-primary text-lg font-semibold mt-2">
                    {o.Game?.GamePrice != null
                        ? `$${Number(o.Game.GamePrice).toFixed(2)}`
                        : "Unavailable"}
                </p>

                <p className="text-sm mt-2">
                    Quantity: {o.OrderCount ?? "Unavailable"}
                </p>

                <p className="text-muted text-sm mt-2">
                    Date: {new Date(o.OrderDate).toLocaleDateString("en-GB")}
                </p>
            </div>

        </div>
    ))

    return (
        <main className="max-w-7xl mx-auto px-4 md:px-8 py-8">

            <div className="mb-8">

                <p className="text-secondary text-sm font-semibold
                tracking-widest uppercase mb-3">
                    Your Purchases
                </p>

                <h1 className="text-3xl md:text-5xl font-bold">
                    My <span className="text-primary">Orders</span>
                </h1>

                <p className="text-muted mt-3">
                    View your order history.
                </p>

            </div>

            <div className="bg-surface border border-border
    rounded-xl p-4 md:p-6 mb-6">

                <label
                    htmlFor="orderSearch"
                    className="block text-sm font-medium mb-2"
                >
                    Search Orders
                </label>

                <input
                    id="orderSearch"
                    type="search"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search by game name..."
                    className="w-full bg-background border border-border
                     rounded-lg px-4 py-3 text-white
                     focus:outline-none focus:border-primary
                      transition-colors"
                />

                <p className="text-muted text-sm mt-3">
                    Showing {filteredOrders.length} of {orders.length} orders
                </p>

            </div>

            {filteredOrders.length === 0 ? (
                <div className="bg-surface border border-border
                     rounded-xl p-12 text-center">

                    <h2 className="text-2xl font-bold">
                        No matching orders
                    </h2>

                    <p className="text-muted mt-3">
                        Try searching for another game.
                    </p>

                    <button
                        onClick={() => setSearch("")}
                        className="bg-primary text-white rounded-lg
                        px-6 py-3 mt-6 font-medium
                         hover:bg-primary/80 transition-colors"
                    >
                        Clear Search
                    </button>

                </div>
            ) : (
                allOrders
            )}

        </main>
    )
}
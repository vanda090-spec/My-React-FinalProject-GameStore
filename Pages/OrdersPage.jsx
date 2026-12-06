import { useOrders } from "../Hooks/useOrders";
import { getGameImage } from "../utils/getGameImage";
import LoadingSpinner from "../Components/LoadingSpinner";
import { Link } from "react-router-dom";

export default function OrdersPage() {

    const { orders, loading, error } = useOrders()

    if (loading) {
        return <LoadingSpinner message="Loading your orders..." />
    }

    if (error) {
        return (
            <div className="max-w-7xl mx-auto px-4 md:px-8 py-8">
                <div className="bg-danger/10 border border-danger/30
                text-danger rounded-xl p-6 text-center"
                    role="alert">

                    <h2 className="text-xl font-bold mb-2">
                        Unable to load orders
                    </h2>

                    <p>{error}</p>

                </div>
            </div>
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

    const allOrders = orders.map((o) => (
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

            {allOrders}

        </main>
    )
}
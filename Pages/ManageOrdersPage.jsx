import { useAllOrders } from "../Hooks/useAllOrders"
import LoadingSpinner from "../Components/LoadingSpinner";

export default function ManageOrdersPage() {

    const { orders, loading, error } = useAllOrders()

    if (loading) {
        return <LoadingSpinner message="Loading all orders..." />
    }

    if (error) {
        return (
            <main className="max-w-7xl mx-auto px-4 md:px-8 py-8">
                <div className="bg-danger/10 border border-danger/30
                rounded-xl p-6 text-center text-danger"
                    role="alert">

                    <h2 className="text-xl font-bold">
                        Unable to load orders
                    </h2>

                    <p className="mt-2 text-sm">
                        {error}
                    </p>

                </div>
            </main>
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
                        Customer orders will appear here.
                    </p>

                </div>

            </main>
        )
    }

    const allOrders = orders.map((o) => (
        <tr className="border-b border-border last:border-b-0 hover:bg-background/50 transition-colors" key={o.OrderID}>
            <td className="px-6 py-4 font-semibold">
                #{o.OrderID}
            </td>
            <td className="px-6 py-4">{o.User?.userName ?? "Unknown customer"}</td>
            <td className="px-6 py-4">{o.Game?.GameName ?? "Unknown game"}</td>
            <td className="px-6 py-4 text-primary font-semibold">
                {o.Game?.GamePrice != null
                    ? `$${Number(o.Game.GamePrice).toFixed(2)}`
                    : "Unavailable"}
            </td>
            <td className="px-6 py-4">{o.OrderCount ?? "Unavailable"}</td>
            <td className="px-6 py-4 text-muted">
                {o.OrderDate
                    ? new Date(o.OrderDate).toLocaleString("en-GB")
                    : "Unavailable"}
            </td>
        </tr>
    ))

    return (
        <main className="max-w-7xl mx-auto px-4 md:px-8 py-8">

            <div className="mb-8">

                <p className="text-secondary text-sm font-semibold
                tracking-widest uppercase mb-3">
                    Staff Portal
                </p>

                <h1 className="text-3xl md:text-5xl font-bold">
                    Manage <span className="text-primary">Orders</span>
                </h1>

                <p className="text-muted mt-3">
                    View and monitor all customer orders.
                </p>

            </div>

            <div className="bg-surface border border-border
                  rounded-xl p-6 mb-8 max-w-xs">

                <p className="text-muted text-sm font-medium">
                    Total Orders
                </p>

                <h2 className="text-primary text-3xl font-bold mt-2">
                    {orders.length}
                </h2>

            </div>

            <div className="bg-surface border border-border
                    rounded-xl overflow-x-auto">

                <table className="w-full text-left text-sm whitespace-nowrap">

                    <thead className="bg-background text-muted
                             border-b border-border">
                        <tr>
                            <th className="px-6 py-4 font-medium">Order ID</th>
                            <th className="px-6 py-4 font-medium">Customer</th>
                            <th className="px-6 py-4 font-medium">Game</th>
                            <th className="px-6 py-4 font-medium">Unit Price</th>
                            <th className="px-6 py-4 font-medium">Quantity</th>
                            <th className="px-6 py-4 font-medium">Date</th>
                        </tr>
                    </thead>

                    <tbody>
                        {allOrders}
                    </tbody>

                </table>

            </div>

        </main>
    )

}
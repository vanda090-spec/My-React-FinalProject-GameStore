import { useAllOrders } from "../Hooks/useAllOrders"
import { useState, useMemo } from "react";
import LoadingSpinner from "../Components/LoadingSpinner";
import ErrorMessage from "../Components/ErrorMessage";
import EmptyState from "../Components/EmptyState";
import Pagination from "@mui/material/Pagination";

export default function ManageOrdersPage() {

    const { orders, loading, error } = useAllOrders()
    const [search, setSearch] = useState("")
    const [sortOrder, setSortOrder] = useState("newest")
    const [currentPage, setCurrentPage] = useState(1)
    const ordersPerPage = 10

    const filteredOrders = useMemo(() => {

        const searchValue = search.trim().toLowerCase()

        return orders.filter((o) => {

            const orderID = String(o.OrderID)
            const customer = (o.User?.userName ?? "").toLowerCase()
            const game = (o.Game?.GameName ?? "").toLowerCase()

            return (
                orderID.includes(searchValue) ||
                `#${orderID}`.includes(searchValue) ||
                customer.includes(searchValue) ||
                game.includes(searchValue)
            )
        })

    }, [orders, search])

    const sortedOrders = useMemo(() => {

        return [...filteredOrders].sort((a, b) => {

            const dateA = new Date(a.OrderDate).getTime()
            const dateB = new Date(b.OrderDate).getTime()

            if (sortOrder === "newest") {
                return dateB - dateA || b.OrderID - a.OrderID
            }

            return dateA - dateB || a.OrderID - b.OrderID
        })

    }, [filteredOrders, sortOrder])

    const totalPages = Math.ceil(
        sortedOrders.length / ordersPerPage
    )

    const paginationOrders = sortedOrders.slice(
        (currentPage - 1) * ordersPerPage,
        currentPage * ordersPerPage
    )

    const clearFilters = () => {
        setSearch("")
        setSortOrder("newest")
        setCurrentPage(1)
    }

    if (loading) {
        return <LoadingSpinner message="Loading all orders..." />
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
                <EmptyState
                    title="No orders yet"
                    message="Customer orders will appear here."
                />
            </main>
        )
    }

    const allOrders = paginationOrders.map((o) => (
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

            <div className="mb-6">

                <div className="flex flex-col md:flex-row gap-4">

                    <div className="flex-1">
                        <label
                            htmlFor="searchOrders"
                            className="block text-sm font-medium text-muted mb-2"
                        >
                            Search Orders
                        </label>

                        <input
                            id="searchOrders"
                            type="search"
                            value={search}
                            onChange={(e) => {
                                setSearch(e.target.value)
                                setCurrentPage(1)
                            }}
                            placeholder="Search by order ID, customer or game..."
                            className="w-full bg-surface
                              border border-border rounded-lg px-4 py-3
                              text-sm text-white placeholder:text-muted
                              focus:outline-none focus:border-primary
                              transition-colors"
                        />
                    </div>

                    <div className="w-full md:w-52">

                        <label
                            htmlFor="sortOrders"
                            className="block text-sm font-medium
                text-muted mb-2"
                        >
                            Sort Orders
                        </label>

                        <select
                            id="sortOrders"
                            value={sortOrder}
                            onChange={(e) => {
                                setSortOrder(e.target.value)
                                setCurrentPage(1)
                            }}
                            className="w-full bg-surface border
                border-border rounded-lg px-4 py-3
                text-sm text-white focus:outline-none
                focus:border-primary transition-colors"
                        >
                            <option value="newest">Newest First</option>
                            <option value="oldest">Oldest First</option>
                        </select>

                    </div>

                </div>

                <div className="flex flex-wrap items-center 
                justify-between gap-3 mt-3">

                    <p className="text-muted text-sm">
                        Showing {paginationOrders.length} of{" "}
                        {filteredOrders.length} matching orders
                    </p>

                    {(search !== "" || sortOrder !== "newest") && (
                        <button
                            onClick={clearFilters}
                            className="text-primary text-sm font-medium
                       hover:text-secondary transition-colors"
                        >
                            Clear Filters
                        </button>
                    )}

                </div>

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
                        {filteredOrders.length === 0 ? (
                            <tr>
                                <td colSpan={6} className="text-center py-12">
                                    <p className="font-semibold">
                                        No matching orders
                                    </p>

                                    <p className="text-muted text-sm mt-2">
                                        Try a different search.
                                    </p>

                                    <button
                                        onClick={() => {
                                            setSearch("")
                                            setCurrentPage(1)
                                        }}
                                        className="text-primary text-sm
                                         font-medium mt-4 hover:text-secondary
                                             transition-colors"
                                    >
                                        Clear Search
                                    </button>
                                </td>
                            </tr>
                        ) : (
                            allOrders
                        )}
                    </tbody>

                </table>

            </div>
            {totalPages > 1 && (
                <div className="flex justify-center mt-8">
                    <Pagination
                        count={totalPages}
                        page={currentPage}
                        onChange={(e, page) => setCurrentPage(page)}
                        shape="rounded"
                        sx={{
                            "& .MuiPaginationItem-root": {
                                color: "var(--color-muted)"
                            },

                            "& .Mui-selected": {
                                backgroundColor: "var(--color-primary)",
                                color: "white"
                            },

                            "& .Mui-selected:hover": {
                                backgroundColor: "var(--color-primary)"
                            },

                            "& .MuiPaginationItem-root:hover": {
                                backgroundColor: "var(--color-border)"
                            }
                        }}
                    />
                </div>
            )}
        </main>
    )

}
import { useCustomers } from "../Hooks/useCustomers";
import LoadingSpinner from "../Components/LoadingSpinner";
import ErrorMessage from "../Components/ErrorMessage";
import EmptyState from "../Components/EmptyState";
import { useState, useMemo } from "react";
import Pagination from "@mui/material/Pagination";

export default function ViewCustomersPage() {

    const { customers, loading, error } = useCustomers()
    const [search, setSearch] = useState("")
    const [currentPage, setCurrentPage] = useState(1)
    const customersPerPage = 10

    const filteredCustomers = useMemo(() => {

        const searchValue = search.trim().toLowerCase()

        return customers.filter((c) => {

            const customerID = String(c.userID)
            const customerName = (c.userName ?? "").toLowerCase()
            const customerEmail = (c.userEmail ?? "").toLowerCase()
            const customerPhone = (c.userPhone ?? "").toLowerCase()
            const customerCountry = (c.userCountry ?? "").toLowerCase()

            return (
                customerID.includes(searchValue) ||
                customerName.includes(searchValue) ||
                customerEmail.includes(searchValue) ||
                customerPhone.includes(searchValue) ||
                customerCountry.includes(searchValue)
            )
        })

    }, [customers, search])

    const totalPages = Math.ceil(
        filteredCustomers.length / customersPerPage
    )

    const paginationCustomers = filteredCustomers.slice(
        (currentPage - 1) * customersPerPage,
        currentPage * customersPerPage
    )

    const clearFilters = () => {
        setSearch("")
        setCurrentPage(1)
    }


    if (loading) {
        return <LoadingSpinner message="Loading customers..." />
    }

    if (error) {
        return (
            <ErrorMessage
                title="Unable to load customers"
                message={error}
            />
        )
    }

    if (customers.length === 0) {
        return (
            <main className="max-w-7xl mx-auto px-4 md:px-8 py-8">
                <EmptyState
                    title="No customers yet"
                    message="Registered customers will appear here."
                />
            </main>
        )
    }

    const allCustomers = paginationCustomers.map((c) => (
        <tr
            key={c.userID}
            className="border-b border-border last:border-b-0
                   hover:bg-background/50 transition-colors"
        >
            <td className="px-6 py-4 font-semibold">
                #{c.userID}
            </td>

            <td className="px-6 py-4 font-medium">
                {c.userName ?? "Unknown"}
            </td>

            <td className="px-6 py-4">
                {c.userEmail ?? "Unavailable"}
            </td>

            <td className="px-6 py-4">
                {c.userPhone ?? "Unavailable"}
            </td>

            <td className="px-6 py-4">
                {c.userCountry ?? "Unavailable"}
            </td>
        </tr>
    ))
    return (
        <main className="max-w-7xl mx-auto px-4 md:px-8 py-8">

            <div className="mb-8">

                <p className="text-secondary text-sm font-semibold
                    tracking-widest uppercase mb-3">
                    Admin Portal
                </p>

                <h1 className="text-3xl md:text-5xl font-bold">
                    View <span className="text-primary">Customers</span>
                </h1>

                <p className="text-muted mt-3">
                    View and monitor registered customers.
                </p>

            </div>

            <div className="bg-surface border border-border
                  rounded-xl p-6 mb-8 max-w-xs">

                <p className="text-muted text-sm font-medium">
                    Total Customers
                </p>

                <h2 className="text-primary text-3xl font-bold mt-2">
                    {customers.length}
                </h2>

            </div>

            <div className="mb-6">
                <input
                    type="text"
                    placeholder="Search customers..."
                    value={search}
                    onChange={(e) => {
                        setSearch(e.target.value)
                        setCurrentPage(1)
                    }}
                    className="w-full bg-surface border border-border
                   rounded-xl px-4 py-3 outline-none
                   focus:border-primary transition-colors"
                />
                <div className="flex justify-between items-center mt-3">
                <p className="text-muted text-sm">
                    Showing {paginationCustomers.length} of{" "}
                    {filteredCustomers.length} matching customers
                </p>

                {search !== "" && (
                    <button
                        onClick={clearFilters}
                        className="text-primary text-sm font-medium
                       hover:text-secondary transition-colors"
                    >
                        Clear Search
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
                            <th className="px-6 py-4 font-medium">Customer ID</th>
                            <th className="px-6 py-4 font-medium">Customer</th>
                            <th className="px-6 py-4 font-medium">Email</th>
                            <th className="px-6 py-4 font-medium">Phone</th>
                            <th className="px-6 py-4 font-medium">Country</th>
                        </tr>
                    </thead>

                    <tbody>
                        {filteredCustomers.length === 0 ? (
                            <tr>
                                <td colSpan={5} className="text-center py-12">
                                    <p className="font-semibold">
                                        No matching customers
                                    </p>

                                    <p className="text-muted text-sm mt-2">
                                        Try a different search.
                                    </p>

                                    <button
                                        onClick={clearFilters}
                                        className="text-primary text-sm font-medium
                                        mt-4 hover:text-secondary
                                          transition-colors"
                                    >
                                        Clear Search
                                    </button>
                                </td>
                            </tr>
                        ) : (
                            allCustomers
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
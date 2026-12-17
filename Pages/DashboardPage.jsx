import { useDashboard } from "../Hooks/useDashboard";
import SalesByGameChart from "../Components/SalesByGameChart";
import SalesByCategoryChart from "../Components/SalesByCategoryChart";
import StatCard from "../Components/StatCard";
import LoadingSpinner from "../Components/LoadingSpinner";
import ErrorMessage from "../Components/ErrorMessage";

export default function DashboardPage() {

    const { statistics, salesByGame, salesByCategory, loading, error } = useDashboard()

    if (loading) {
        return <LoadingSpinner message="Loading dashboard..." />
    }

    if (error) {
        return (
            <ErrorMessage
                title="Unable to load dashboard"
                message={error}
            />
        )
    }

    return (
        <main className="max-w-7xl mx-auto px-4 py-8">

            <div className="mb-8">

                <p className="text-secondary text-sm font-semibold uppercase tracking-wider">
                    Admin Portal
                </p>

                <h1 className="text-3xl md:text-4xl font-bold mt-2">
                    Store <span className="text-primary">Dashboard</span>
                </h1>

                <p className="text-muted mt-2">
                    Monitor store performance and sales statistics.
                </p>

            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">

                <StatCard
                    title="Total Customers"
                    value={statistics.totalCustomers}
                    description="Registered customers"
                />

                <StatCard
                    title="Total Orders"
                    value={statistics.totalOrders}
                    description="All order records"
                />

                <StatCard
                    title="Total Games"
                    value={statistics.totalGames}
                    description="Games in catalog"
                />

                <StatCard
                    title="Units Sold"
                    value={statistics.unitsSold}
                    description="Total games purchased"
                />

                <StatCard
                    title="Available Stock"
                    value={statistics.availableStock}
                    description="Units currently in stock"
                />

                <StatCard
                    title="Estimated Revenue"
                    value={`$${statistics.estimatedRevenue.toFixed(2)}`}
                    description="Based on current game prices"
                />

            </div>

            <div className="grid grid-cols-1 gap-6">

                <SalesByGameChart data={salesByGame} />

                <SalesByCategoryChart data={salesByCategory} />

            </div>
            
        </main>
    )
}
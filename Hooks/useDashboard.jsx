import { useGames } from "./useGames";
import { useAllOrders } from "./useAllOrders";
import { useCustomers } from "./useCustomers";
import { useMemo } from "react";

export function useDashboard() {

    const gamesData = useGames()
    const ordersData = useAllOrders()
    const customersData = useCustomers()

    const games = gamesData.games
    const orders = ordersData.orders
    const customers = customersData.customers

    const loading = gamesData.loading ||
        ordersData.loading ||
        customersData.loading

    const error = gamesData.error ||
        ordersData.error ||
        customersData.error

    const statistics = useMemo(() => {

        const totalCustomers = customers.length
        const totalOrders = orders.length
        const totalGames = games.length

        const unitsSold = orders.reduce(
            (total, o) => total + o.OrderCount, 0
        )

        const availableStock = games.reduce(
            (total, g) => total + g.GameStock, 0
        )

        const estimatedRevenue = orders.reduce(
            (total, o) => total +
                (o.Game?.GamePrice ?? 0) * o.OrderCount, 0
        )

        return {
            totalCustomers,
            totalOrders,
            totalGames,
            unitsSold,
            availableStock,
            estimatedRevenue
        }

    }, [customers, orders, games])

    const salesByGame = useMemo(() => {

    return games.map(g => {

        const unitsSold = orders
            .filter(o => o.GameID === g.GameID)
            .reduce((total, o) => total + o.OrderCount, 0)

        return {
            gameName: g.GameName,
            unitsSold: unitsSold
        }
    })

}, [games, orders])

const salesByCategory = useMemo(() => {

    const categories = Object.create(null)

    orders.forEach(o => {

        const category = o.Game?.GameCategory ?? "Unknown"

        categories[category] =
            (categories[category] ?? 0) + o.OrderCount
    })

    return Object.entries(categories).map(([category, unitsSold]) => ({
        category,
        unitsSold
    }))

}, [orders])

    return {games,orders,customers,statistics,salesByGame,salesByCategory,loading,error}
}
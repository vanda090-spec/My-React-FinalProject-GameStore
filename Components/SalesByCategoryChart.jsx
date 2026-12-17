import { PieChart } from "@mui/x-charts/PieChart";
import { ThemeProvider } from "@mui/material/styles";
import { chartTheme } from "../utils/chartTheme";


export default function SalesByCategoryChart({ data }) {

    const chartData = data.map((c, index) => ({
        id: index,
        value: c.unitsSold,
        label: c.category
    }))

    return (
        <div className="bg-surface border border-border rounded-2xl p-6">

            <h2 className="text-xl font-bold">
                Sales by Category
            </h2>

            <p className="text-muted text-sm mt-1 mb-6">
                Distribution of units sold by category.
            </p>
            {data.length === 0 ? (

                <div className="h-[350px] flex flex-col items-center justify-center text-center">

                    <h3 className="text-lg font-semibold text-primary">
                        No sales yet
                    </h3>

                    <p className="text-muted text-sm mt-2">
                        Sales statistics will appear once customers place orders.
                    </p>

                </div>

            ) : (

                <ThemeProvider theme={chartTheme}>

                    <PieChart
                        series={[
                            {
                                data: chartData,
                                innerRadius: 60,
                                paddingAngle: 3,
                                cornerRadius: 5
                            }
                        ]}
                        colors={[
                            "#8b5cf6",
                            "#22d3ee",
                            "#22c55e",
                            "#f59e0b",
                            "#ec4899"
                        ]}
                        height={350}
                    />

                </ThemeProvider>

            )}
        </div>
    )
}
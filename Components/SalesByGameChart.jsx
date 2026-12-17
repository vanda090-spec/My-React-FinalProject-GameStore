import { BarChart } from "@mui/x-charts/BarChart";
import { ThemeProvider } from "@mui/material/styles";
import { chartTheme } from "../utils/chartTheme";


export default function SalesByGameChart({ data }) {

    return (
        <div className="bg-surface border border-border rounded-2xl p-6">

            <h2 className="text-xl font-bold">
                Units Sold by Game
            </h2>

            <p className="text-muted text-sm mt-1 mb-6">
                Sales performance across all games.
            </p>
            <ThemeProvider theme={chartTheme}>

                <BarChart
                    dataset={data}
                    xAxis={[
                        {
                            scaleType: "band",
                            dataKey: "gameName"
                        }
                    ]}
                    yAxis={[
                        {
                            min: 0,
                            tickMinStep: 1
                        }
                    ]}
                    series={[
                        {
                            dataKey: "unitsSold",
                            label: "Units Sold",
                            color: "#8b5cf6"
                        }
                    ]}
                    height={350}
                />

            </ThemeProvider>

        </div>
    )
}
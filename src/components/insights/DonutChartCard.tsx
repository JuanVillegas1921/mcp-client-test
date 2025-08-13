import { PieChart, Edit, RefreshCw, MoreHorizontal } from "lucide-react"
import { ResponsiveContainer, Pie, Cell } from "recharts"
import { Button } from "../ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "../ui/chart"
import DataTable from "./DataTable"

const defaultChartData = [
  { name: "Label 1", value: 75, fill: "#0f766e" },
  { name: "Label 2", value: 25, fill: "#f59e0b" },
]

const defaultChartConfig = {
  value: { label: "Value" },
  "Label 1": { label: "Label 1", color: "#0f766e" },
  "Label 2": { label: "Label 2", color: "#f59e0b" },
}

function DonutChartCard({
  title = "Chart",
  description = "Panel Description",
  data = defaultChartData,
  config = defaultChartConfig,
}: {
  title?: string
  description?: string
  data?: { name: string; value: number; fill: string }[]
  config?: Record<string, any>
}) {
  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-sm">{title}</CardTitle>
        <p className="text-xs text-muted-foreground">{description}</p>
      </CardHeader>
      <CardContent>
        <ChartContainer config={config} className="h-48 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={data} cx="50%" cy="50%" innerRadius={40} outerRadius={80} paddingAngle={2} dataKey="value">
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.fill} />
                ))}
              </Pie>
              <ChartTooltip content={<ChartTooltipContent />} />
            </PieChart>
          </ResponsiveContainer>
        </ChartContainer>

        <div className="flex items-center gap-4 mt-4 text-xs">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-teal-700 rounded-sm" />
            <span>Label</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-amber-500 rounded-sm" />
            <span>Label</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

export default function InsightsPanel({ rows }: { rows: { col1: string; col2: string; col3: string }[] }) {
  return (
    <>
      {/* Data Table Section */}
      <div className="flex-1 p-4">
        <div className="flex items-center justify-between mb-4">
          <span className="text-sm text-muted-foreground">Explanation for the grid below</span>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm"><Edit className="h-4 w-4" /></Button>
            <Button variant="ghost" size="sm"><RefreshCw className="h-4 w-4" /></Button>
            <Button variant="ghost" size="sm"><MoreHorizontal className="h-4 w-4" /></Button>
          </div>
        </div>
        <DataTable rows={rows} />
      </div>

      {/* Chart Section */}
      <div className="border-t border-border p-4">
        <div className="flex items-center justify-between mb-4">
          <span className="text-sm text-muted-foreground">Explanation for the chart below</span>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm"><RefreshCw className="h-4 w-4" /></Button>
            <Button variant="ghost" size="sm"><MoreHorizontal className="h-4 w-4" /></Button>
          </div>
        </div>

        <DonutChartCard />

        <div className="flex items-center justify-between mt-4">
          <Button variant="outline" size="sm">Clear</Button>
          <div className="flex gap-2">
            <Button variant="outline" size="sm"><RefreshCw className="h-4 w-4 mr-1" />Refresh All</Button>
            <Button variant="outline" size="sm">Export</Button>
          </div>
        </div>
      </div>
    </>
  )
}
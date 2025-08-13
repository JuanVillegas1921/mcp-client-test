import { RefreshCw } from "lucide-react";
import { Card, CardContent } from "../ui/card";

export default function DataTable({
  rows,
}: {
  rows: { col1: string; col2: string; col3: string }[]
}) {
  return (
    <Card>
      <CardContent className="p-0">
        <div className="border-b border-border">
          <div className="grid grid-cols-3 gap-4 p-3 bg-muted/50">
            <div className="font-medium text-sm">Column 1</div>
            <div className="font-medium text-sm">Column 2</div>
            <div className="font-medium text-sm flex items-center gap-1">
              Column3
              <RefreshCw className="h-3 w-3" />
            </div>
          </div>
        </div>
        {rows.map((row, index) => (
          <div key={index} className="grid grid-cols-3 gap-4 p-3 border-b border-border last:border-b-0">
            <div className="text-sm">{row.col1}</div>
            <div className="text-sm text-muted-foreground">{row.col2}</div>
            <div className="text-sm">{row.col3}</div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
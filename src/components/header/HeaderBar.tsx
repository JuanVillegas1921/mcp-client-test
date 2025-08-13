import { Settings } from "lucide-react";
import { Button } from "../ui/button";

export default function HeaderBar({ title }: { title: string }) {
  return (
    <div className="h-14 border-b border-border bg-card flex items-center justify-between px-6">
      <div className="flex items-center gap-2">
        <div className="w-6 h-6 bg-primary rounded flex items-center justify-center">
          <div className="w-3 h-3 bg-primary-foreground rounded-sm" />
        </div>
        <span className="font-medium">{title}</span>
      </div>
      <Button variant="ghost" size="sm">
        <Settings className="h-4 w-4" />
      </Button>
    </div>
  )
}


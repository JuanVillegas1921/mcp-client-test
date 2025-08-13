import type { ChatMessage } from "@/lib/types"
import { Button } from "../ui/button"
import { Copy, MoreHorizontal, Share } from "lucide-react"

export function ChatBubble({ message }: { message: ChatMessage }) {
  if (message.type === "user") {
    return (
      <div className="flex justify-end mb-4">
        <div className="max-w-[80%] bg-background border-2  rounded-lg p-4">
          <p className="text-sm">{message.content}</p>
        </div>
      </div>
    )
  }

  return (
    <div className="flex justify-start mb-4">
      <div className="max-w-[80%] bg-background border border-border rounded-lg p-4">
        <p className="text-sm text-muted-foreground mb-4">{message.content}</p>

        <div className="flex items-center justify-between">
          {message.actions && (
            <div className="flex gap-2">
              {message.actions.map((action, index) => (
                <Button key={index} variant={action.variant} size="sm">
                  {action.label}
                </Button>
              ))}
            </div>
          )}

          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm"><Share className="h-4 w-4" /></Button>
            <Button variant="ghost" size="sm"><Copy className="h-4 w-4" /></Button>
            <Button variant="ghost" size="sm"><MoreHorizontal className="h-4 w-4" /></Button>
          </div>
        </div>
      </div>
    </div>
  )
}
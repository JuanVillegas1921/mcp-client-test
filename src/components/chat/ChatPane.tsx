import type { ChatMessage } from "@/lib/types"
import { ChatBubble } from "./ChatBubble"
import { Textarea } from "../ui/textarea"
import { Checkbox } from "@radix-ui/react-checkbox"
import { Button } from "../ui/button"
import { Send } from "lucide-react"

export default function ChatPane({
  messages,
  chatInput,
  setChatInput,
}: {
  messages: ChatMessage[]
  chatInput: string
  setChatInput: (v: string) => void
}) {
  return (
    <div className="flex-1 flex flex-col">
      <div className="flex-1 overflow-y-auto p-6">
        {messages.map((message) => (
          <ChatBubble key={message.id} message={message} />
        ))}
      </div>

      {/* <div className="border-t border-border p-6"> */}
        {/* <div className="space-y-4">
          <Textarea
            placeholder="Ask me something..."
            value={chatInput}
            onChange={(e) => setChatInput(e.target.value)}
            className="min-h-[100px] resize-none"
          />

          <div className="flex items-center justify-between">
            <Button>
              <Send className="h-4 w-4 mr-2" />
              Send
            </Button>
          </div>
        </div> */}
      {/* </div> */}
    </div>
  )
}
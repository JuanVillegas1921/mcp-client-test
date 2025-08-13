export interface ChatMessage {
  id: number
  type: "user" | "assistant" | "assistant-with-actions"
  content: string
  actions?: { label: string; variant: "default" | "outline" | "ghost" }[]
}

export interface ThreadItem {
  id: number
  title: string
  description: string
  starred?: boolean
}
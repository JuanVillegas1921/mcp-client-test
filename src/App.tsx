import './App.css'
import { useState } from "react"
import ChatPane from './components/chat/ChatPane'
import HeaderBar from './components/header/HeaderBar'
import DashboardLayout from './components/layout/DashboardLayout'
import { ThreadsSidebar } from './components/threads/ThreadsSidebar'
import type { ChatMessage, ThreadItem } from './lib/types'
import InsightsPanel from './components/insights/DonutChartCard'

function App() {
  const [searchQuery, setSearchQuery] = useState("")
  const [chatInput, setChatInput] = useState("")

  const [messages] = useState<ChatMessage[]>([
    { id: 1, type: "user", content: "Amet minim mollit non deserunt ullamco" },
    { id: 2, type: "assistant", content: "Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim velit mollit. Exercitation veniam consequat sunt nostrud amet." },
    { id: 3, type: "user", content: "Amet minim mollit non deserunt ullamco" },
    { id: 4, type: "assistant-with-actions", content: "Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint. Velit officia consequat duis enim velit mollit. Exercitation veniam consequat sunt nostrud amet.", actions: [ { label: "Continue", variant: "default" }, { label: "Cancel", variant: "default" } ] },
  ])

  const threads: ThreadItem[] = [
    { id: 1, title: "Thread Tile 1", description: "Lorem ipsum dolor sit amet consectetur. Lectus fermentum pharetra nisl quam morbi...", starred: true },
    { id: 2, title: "Thread Tile 2", description: "Lorem ipsum dolor sit amet consectetur. Lectus fermentum pharetra nisl quam morbi..." },
    { id: 3, title: "Thread Tile 3", description: "Lorem ipsum dolor sit amet consectetur. Lectus fermentum pharetra nisl quam morbi..." },
    { id: 4, title: "Thread Tile 4", description: "Lorem ipsum dolor sit amet consectetur. Lectus fermentum pharetra nisl quam morbi..." },
    { id: 5, title: "Thread Tile 5", description: "Lorem ipsum dolor sit amet consectetur. Lectus fermentum pharetra nisl quam morbi..." },
    { id: 6, title: "Thread Tile 6", description: "Lorem ipsum dolor sit amet consectetur. Lectus fermentum pharetra nisl quam morbi..." },
  ]

  const tableData = [
    { col1: "Text", col2: "--", col3: "Value" },
    { col1: "Text", col2: "--", col3: "Value" },
    { col1: "Text", col2: "--", col3: "Value" },
    { col1: "Text", col2: "--", col3: "Value" },
    { col1: "Text", col2: "--", col3: "Value" },
    { col1: "Text", col2: "--", col3: "Value" },
  ]

  return (
    <DashboardLayout
      // header={<HeaderBar title="Oracle Data Chart" />}
      // left={<ThreadsSidebar threads={threads} searchQuery={searchQuery} setSearchQuery={setSearchQuery} />}
      center={<ChatPane messages={messages} chatInput={chatInput} setChatInput={setChatInput} />}
      // right={<InsightsPanel rows={tableData} />}
    />
  )
}

export default App

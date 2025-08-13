import { Settings, Search, Badge, Star } from "lucide-react"
import { Button } from "../ui/button"
import { Card, CardContent } from "../ui/card"
import { Input } from "../ui/input"
import type { ThreadItem } from "@/lib/types"



export function ThreadsSidebar({
  threads,
  searchQuery,
  setSearchQuery,
}: {
  threads: ThreadItem[]
  searchQuery: string
  setSearchQuery: (v: string) => void
}) {
  return (
    <>
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold">Threads</h2>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm">
              <Settings className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="sm">
              <Search className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <div className="flex gap-2 mb-4">
          <Input
            placeholder="Search and filter"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="flex-1"
          />
          <Button variant="outline" size="sm">Search</Button>
        </div>

        <div className="flex items-center gap-2 mb-4">
          <span className="text-sm text-muted-foreground">Applied filters</span>
          <Badge variant="secondary" className="text-xs">Text All</Badge>
        </div>

        <Button className="w-full bg-primary text-primary-foreground">New Thread</Button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {threads.map((thread) => (
          <Card key={thread.id} className="cursor-pointer hover:bg-accent/50 transition-colors">
            <CardContent className="p-4">
              <div className="flex items-start justify-between mb-2">
                <h3 className="font-medium text-sm">{thread.title}</h3>
                <div className="flex items-center gap-1">
                  {thread.starred && <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />}
                  <Settings className="h-4 w-4 text-muted-foreground" />
                </div>
              </div>
              <p className="text-xs text-muted-foreground line-clamp-2">{thread.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </>
  )
}
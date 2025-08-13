export default function DashboardLayout({
  header,
  left,
  center,
  right,
}: {
  header: React.ReactNode
  left: React.ReactNode
  center: React.ReactNode
  right: React.ReactNode
}) {
  return (
    <div className="h-screen bg-background text-foreground flex">
      {/* Left */}
      <aside className="w-80 border-r border-border bg-card flex flex-col">{left}</aside>

      {/* Center */}
      <main className="flex-1 flex flex-col">
        {header}
        {center}
      </main>

      {/* Right */}
      <aside className="w-96 border-l border-border bg-card flex flex-col">{right}</aside>
    </div>
  )
}

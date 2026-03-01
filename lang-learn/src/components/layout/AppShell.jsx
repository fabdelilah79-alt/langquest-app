import BottomNav from './BottomNav'

export default function AppShell({ children }) {
  return (
    <div className="min-h-screen bg-dark-900 flex flex-col">
      <main className="flex-1 pb-20 overflow-y-auto">
        {children}
      </main>
      <BottomNav />
    </div>
  )
}

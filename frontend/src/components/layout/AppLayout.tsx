import { useState } from "react"
import { Link, Outlet, useLocation } from "react-router-dom"
import { ModeToggle } from "@/components/mode-toogle"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { Home, FileText, Clock, Braces, Code, Table2, PanelLeft, ChevronLeft, ChevronRight } from "lucide-react"

const navItems = [
  { title: "Home", path: "/", icon: Home },
  { title: "Text Diff", path: "/text-diff", icon: FileText },
  { title: "JSON Utils", path: "/json-utils", icon: Braces },
  { title: "Epoch Tools", path: "/epoch-tools", icon: Clock },
  { title: "Code Editor", path: "/code-editor", icon: Code },
  { title: "CSV Viewer", path: "/csv-viewer", icon: Table2 },
]

export function AppLayout() {
  const location = useLocation()
  const [open, setOpen] = useState(true)

  // paddingTop: 28px reserves the Wails draggable title-bar region on macOS
  return (
    <div className="flex h-screen flex-col overflow-hidden" style={{ paddingTop: "28px" }}>
      <div className="flex flex-1 min-h-0">
        {/* Sidebar — plain flex item, no fixed positioning */}
        <aside
          className={cn(
            "flex flex-col flex-shrink-0 border-r bg-sidebar overflow-hidden",
            "transition-[width] duration-200 ease-linear",
            open ? "w-64" : "w-0"
          )}
        >
          <div className="border-b px-6 py-4 h-14 shrink-0" />
          <nav className="flex-1 overflow-y-auto p-2">
            {navItems.map((item) => {
              const Icon = item.icon
              const isActive = location.pathname === item.path
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={cn(
                    "flex items-center gap-2 rounded-md px-3 py-2 text-sm whitespace-nowrap transition-colors",
                    isActive
                      ? "bg-sidebar-accent text-sidebar-accent-foreground font-medium"
                      : "text-sidebar-foreground hover:bg-sidebar-accent/50"
                  )}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span>{item.title}</span>
                </Link>
              )
            })}
          </nav>
        </aside>

        {/* Main content */}
        <div className="flex flex-1 min-w-0 flex-col">
          <header className="flex h-14 shrink-0 items-center justify-between border-b px-6">
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="sm"
                className="flex items-center gap-1 px-2"
                onClick={() => setOpen((o) => !o)}
              >
                <PanelLeft className="h-4 w-4" />
                {open ? (
                  <ChevronLeft className="h-3.5 w-3.5" />
                ) : (
                  <ChevronRight className="h-3.5 w-3.5" />
                )}
                <span className="sr-only">Toggle Sidebar</span>
              </Button>
              <h1 className="text-xl font-semibold text-balance">
                {navItems.find((item) => item.path === location.pathname)?.title ?? "Tools"}
              </h1>
            </div>
            <ModeToggle />
          </header>
          <main className="flex-1 overflow-y-auto">
            {/* Wails drag region requires 28px top offset set on root; this inner wrapper provides consistent page padding and max-width */}
            <div className="max-w-7xl mx-auto p-6">
              <Outlet />
            </div>
          </main>
        </div>
      </div>
    </div>
  )
}

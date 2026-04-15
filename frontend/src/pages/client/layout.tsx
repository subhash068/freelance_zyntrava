import { useState, useEffect } from 'react'
import { Link, useLocation, Outlet } from 'react-router-dom'
import { useAuth } from '@/store/useAuth'
import { cn } from '@/lib/utils'
import { 
  LayoutDashboard,
  Briefcase,
  Search,
  LogOut,
  Menu,
  X
} from 'lucide-react'

const clientNav = [
  { name: 'Overview', to: '/client/dashboard', icon: LayoutDashboard },
  { name: 'My Projects', to: '/client/projects', icon: Briefcase },
  { name: 'My Audits', to: '/client/audits', icon: Search },
]

export default function ClientLayout() {
  const location = useLocation()
  const pathname = location.pathname
  const { signOut, profile } = useAuth()
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)

  useEffect(() => {
    if (window.innerWidth >= 768) {
      setIsSidebarOpen(true)
    }
  }, [])

  const handleLogout = async () => {
    await signOut()
  }

  const currentNav = clientNav.find(n => n.to === pathname)

  return (
    <div className="min-h-screen bg-background flex">
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-background/80 backdrop-blur-sm z-40 md:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      <aside 
        className={cn(
          "fixed md:sticky top-0 left-0 h-screen bg-card border-r border-border transition-all duration-300 z-50",
          isSidebarOpen ? "w-64 translate-x-0" : "w-64 md:w-20 -translate-x-full md:translate-x-0"
        )}
      >
        <div className="p-6 flex items-center justify-between">
          <Link to="/" className="group flex items-center">
            <div className="relative w-32 h-10 group-hover:scale-105 transition-transform">
              <img 
                src="/logo.png" 
                alt="Zyntrava Solutions" 
                className="object-contain object-left h-full"
              />
            </div>
          </Link>
          <button 
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="p-2 hover:bg-muted rounded-lg transition-colors md:hidden"
          >
            <X size={20} />
          </button>
        </div>

        <nav className="mt-8 px-4 space-y-2">
          {clientNav.map((item) => (
            <Link
              key={item.name}
              to={item.to}
              onClick={() => {
                if (window.innerWidth < 768) setIsSidebarOpen(false)
              }}
              className={cn(
                "flex items-center gap-3 p-3 rounded-xl transition-all group",
                pathname === item.to 
                  ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20" 
                  : "hover:bg-muted text-muted-foreground hover:text-foreground"
              )}
            >
              <item.icon size={20} />
              <span className={cn("font-medium", !isSidebarOpen && "md:hidden")}>{item.name}</span>
            </Link>
          ))}
        </nav>

        <div className="absolute bottom-8 left-0 right-0 px-4">
          <div className={cn("p-4 mb-4 rounded-xl bg-primary/5 border border-primary/10", !isSidebarOpen && "md:hidden")}>
            <p className="text-xs text-muted-foreground mb-2">Need help?</p>
            <Link to="/contact" className="text-xs font-bold text-primary hover:underline">
              Contact Support
            </Link>
          </div>
          <button
            onClick={handleLogout}
            className={cn(
              "flex items-center gap-3 p-3 w-full rounded-xl text-destructive hover:bg-destructive/10 transition-colors",
              !isSidebarOpen && "md:justify-center"
            )}
          >
            <LogOut size={20} />
            <span className={cn("font-medium", !isSidebarOpen && "md:hidden")}>Logout</span>
          </button>
        </div>
      </aside>

      <main className="flex-1 min-w-0 flex flex-col">
        <header className="h-16 border-b border-border bg-background/50 backdrop-blur-sm sticky top-0 z-40 px-4 md:px-8 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="p-2 hover:bg-muted rounded-lg transition-colors md:hidden"
            >
              <Menu size={20} />
            </button>
            <h2 className="font-bold text-lg md:text-xl">
              {currentNav?.name || 'Welcome'}
            </h2>
          </div>
          <div className="flex items-center gap-4">
            <div className="w-8 h-8 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center text-xs font-bold text-primary">
              {profile?.full_name?.substring(0, 2).toUpperCase() || 'CL'}
            </div>
          </div>
        </header>
        <div className="p-4 md:p-8">
          <Outlet />
        </div>
      </main>
    </div>
  )
}

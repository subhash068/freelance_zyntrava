import { useState, useEffect } from 'react'
import { Link, useLocation, Outlet } from 'react-router-dom'
import { useAuth } from '@/store/useAuth'
import { cn } from '@/lib/utils'
import { 
  Users, 
  Briefcase, 
  Settings, 
  LogOut,
  LayoutDashboard,
  Layers,
  Search,
  Menu,
  X
} from 'lucide-react'

const adminNav = [
  { name: 'Overview', to: '/admin/dashboard', icon: LayoutDashboard },
  { name: 'Leads', to: '/admin/leads', icon: Users },
  { name: 'Manage Users', to: '/admin/users', icon: Settings },
  { name: 'Services', to: '/admin/services', icon: Layers },
  { name: 'Projects', to: '/admin/projects', icon: Briefcase },
  { name: 'Audits', to: '/admin/audits', icon: Search },
]

export default function AdminLayout() {
  const location = useLocation()
  const pathname = location.pathname
  const { signOut, profile } = useAuth()
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)

  useEffect(() => {
    if (window.innerWidth >= 1024) {
      setIsSidebarOpen(true)
    }
  }, [])

  const handleLogout = async () => {
    await signOut()
  }

  const currentNav = adminNav.find(n => n.to === pathname)

  return (
    <div className="min-h-screen bg-background flex">
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-background/80 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      <aside 
        className={cn(
          "fixed lg:sticky top-0 left-0 h-screen bg-card border-r border-border transition-all duration-300 z-50",
          isSidebarOpen ? "w-64 translate-x-0" : "w-64 lg:w-20 -translate-x-full lg:translate-x-0"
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
            className="p-2 hover:bg-muted rounded-lg transition-colors lg:hidden"
          >
            <X size={20} />
          </button>
        </div>

        <nav className="mt-8 px-4 space-y-2">
          {adminNav.map((item) => (
            <Link
              key={item.name}
              to={item.to}
              onClick={() => {
                if (window.innerWidth < 1024) setIsSidebarOpen(false)
              }}
              className={cn(
                "flex items-center gap-3 p-3 rounded-xl transition-all group",
                pathname === item.to 
                  ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20" 
                  : "hover:bg-muted text-muted-foreground hover:text-foreground"
              )}
            >
              <item.icon size={20} />
              <span className={cn("font-medium", !isSidebarOpen && "lg:hidden")}>{item.name}</span>
            </Link>
          ))}
        </nav>

        <div className="absolute bottom-8 left-0 right-0 px-4">
          <button
            onClick={handleLogout}
            className={cn(
              "flex items-center gap-3 p-3 w-full rounded-xl text-destructive hover:bg-destructive/10 transition-colors",
              !isSidebarOpen && "lg:justify-center"
            )}
          >
            <LogOut size={20} />
            <span className={cn("font-medium", !isSidebarOpen && "lg:hidden")}>Logout</span>
          </button>
        </div>
      </aside>

      <main className="flex-1 min-w-0 flex flex-col">
        <header className="h-16 border-b border-border bg-background/50 backdrop-blur-sm sticky top-0 z-40 px-4 lg:px-8 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="p-2 hover:bg-muted rounded-lg transition-colors lg:hidden"
            >
              <Menu size={20} />
            </button>
            <h2 className="font-bold text-lg lg:text-xl">
              {currentNav?.name || 'Dashboard'}
            </h2>
          </div>
          <div className="flex items-center gap-4">
            <div className="w-8 h-8 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center text-xs font-bold text-primary">
              AD
            </div>
          </div>
        </header>
        <div className="p-4 lg:p-8">
          <Outlet />
        </div>
      </main>
    </div>
  )
}

import { useState, useEffect } from 'react'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { 
  Briefcase, 
  Search, 
  Clock, 
  CheckCircle2,
  Rocket,
  ArrowRight,
  ShieldCheck,
  User,
  Mail,
  BadgeCheck,
  Calendar
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { supabase } from '@/lib/supabase'
import { useAuth } from '@/store/useAuth'

export default function ClientDashboardPage() {
  const { user, profile } = useAuth()
  const [projects, setProjects] = useState<any[]>([])
  const [audits, setAudits] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchData() {
      if (!user) return
      setLoading(true)
      
      const [projectsRes, auditsRes] = await Promise.all([
        supabase.from('projects').select('*').eq('client_id', user.id),
        supabase.from('audit_reports').select('*').eq('client_id', user.id)
      ])

      if (projectsRes.data) setProjects(projectsRes.data)
      if (auditsRes.data) setAudits(auditsRes.data)
      setLoading(false)
    }

    fetchData()
  }, [user])

  if (loading) return (
    <div className="flex items-center justify-center p-20">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
    </div>
  )

  const activeProjects = projects?.filter(p => p.status === 'ongoing') || []
  const getGreeting = () => {
    const hour = new Date().getHours()
    if (hour < 12) return "Good morning"
    if (hour < 18) return "Good afternoon"
    return "Good evening"
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">{getGreeting()}, {profile?.full_name || user?.email?.split('@')[0]}!</h1>
          <p className="text-muted-foreground transition-all">Welcome back to your Zyntrava dashboard.</p>
        </div>
        <Link to="/audit">
          <Button>
            <Search className="w-4 h-4 mr-2" /> Request New Audit
          </Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="border-none bg-primary text-primary-foreground shadow-xl shadow-primary/20">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="p-2 rounded-lg bg-white/20">
                <Briefcase className="w-5 h-5" />
              </div>
            </div>
            <div className="text-3xl font-bold">{activeProjects.length}</div>
            <div className="text-sm opacity-80">Active Projects</div>
          </CardContent>
        </Card>

        <Card className="border-none bg-card/50 backdrop-blur-md">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-500">
                <ShieldCheck className="w-5 h-5" />
              </div>
            </div>
            <div className="text-3xl font-bold">{audits?.length || 0}</div>
            <div className="text-sm text-muted-foreground">Reports Generated</div>
          </CardContent>
        </Card>

        <Card className="border-none bg-card/50 backdrop-blur-md">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="p-2 rounded-lg bg-blue-500/10 text-blue-500">
                <Clock className="w-5 h-5" />
              </div>
            </div>
            <div className="text-3xl font-bold">24/7</div>
            <div className="text-sm text-muted-foreground">Priority Support</div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Active Projects Summary */}
        <Card className="border-none bg-card/50 backdrop-blur-md">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Active Projects</CardTitle>
            <Link to="/client/projects">
              <span className="text-sm text-primary hover:underline flex items-center">
                All Projects <ArrowRight size={14} className="ml-1" />
              </span>
            </Link>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {activeProjects.map((project) => (
                <div key={project.id} className="flex items-center justify-between p-4 rounded-xl bg-muted/30 border border-border/50">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Rocket className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <div className="font-medium">{project.title}</div>
                      <div className="text-xs text-muted-foreground">In progress • {project.tech_stack?.join(', ')}</div>
                    </div>
                  </div>
                  <div className="h-2 w-24 bg-muted rounded-full overflow-hidden hidden md:block">
                    <div className="h-full bg-primary w-2/3" />
                  </div>
                </div>
              ))}
              {!activeProjects.length && (
                <div className="text-center py-12">
                  <Briefcase className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-20" />
                  <p className="text-sm text-muted-foreground">No active projects at the moment.</p>
                  <Link to="/services">
                    <Button variant="ghost" size="sm" className="mt-4 text-primary">Browse our services</Button>
                  </Link>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Recent Audits Summary */}
        <Card className="border-none bg-card/50 backdrop-blur-md">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Security & Audit Reports</CardTitle>
            <Link to="/client/audits">
              <span className="text-sm text-primary hover:underline flex items-center">
                View All <ArrowRight size={14} className="ml-1" />
              </span>
            </Link>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {audits?.slice(0, 3).map((audit) => (
                <div key={audit.id} className="flex items-center justify-between p-4 rounded-xl bg-muted/30 border border-border/50">
                  <div className="flex items-center gap-4">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                      audit.status === 'completed' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-orange-500/10 text-orange-500'
                    }`}>
                      {audit.status === 'completed' ? <CheckCircle2 className="w-5 h-5" /> : <Clock className="w-5 h-5" />}
                    </div>
                    <div>
                      <div className="font-medium text-sm truncate max-w-[150px]">{audit.website_url}</div>
                      <div className="text-xs text-muted-foreground capitalize">{audit.status}</div>
                    </div>
                  </div>
                  {audit.status === 'completed' ? (
                    <Button variant="outline" size="sm" className="h-8 py-0">View Report</Button>
                  ) : (
                    <span className="text-xs text-muted-foreground italic">Reviewing...</span>
                  )}
                </div>
              ))}
              {!audits?.length && (
                <div className="text-center py-12">
                  <Search className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-20" />
                  <p className="text-sm text-muted-foreground">No reports found.</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Profile Section */}
      <Card className="border-none bg-gradient-to-br from-primary/10 via-background to-background backdrop-blur-md border border-primary/5 overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-5">
          <User size={120} className="text-primary" />
        </div>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <User className="w-5 h-5 text-primary" />
            Your Profile
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="flex flex-col gap-1">
              <div className="text-xs text-muted-foreground flex items-center gap-1 mb-1">
                <User size={12} /> Full Name
              </div>
              <div className="font-semibold text-lg">{profile?.full_name || 'Not set'}</div>
            </div>
            
            <div className="flex flex-col gap-1">
              <div className="text-xs text-muted-foreground flex items-center gap-1 mb-1">
                <Mail size={12} /> Email Address
              </div>
              <div className="font-semibold text-lg truncate">{user?.email}</div>
            </div>

            <div className="flex flex-col gap-1">
              <div className="text-xs text-muted-foreground flex items-center gap-1 mb-1">
                <BadgeCheck size={12} /> Account Type
              </div>
              <div className="flex items-center gap-2">
                <span className="font-semibold text-lg capitalize">{profile?.role || 'Client'}</span>
                <span className="px-2 py-0.5 rounded-full bg-primary/10 text-primary text-[10px] font-bold uppercase tracking-wider">Verified</span>
              </div>
            </div>

            <div className="flex flex-col gap-1">
              <div className="text-xs text-muted-foreground flex items-center gap-1 mb-1">
                <Calendar size={12} /> Member Since
              </div>
              <div className="font-semibold text-lg">
                {user?.created_at ? new Date(user.created_at).toLocaleDateString('en-US', { month: 'long', year: 'numeric' }) : 'Recent'}
              </div>
            </div>
          </div>
          <div className="mt-8 pt-6 border-t border-border/50 flex flex-wrap gap-4">
            <Button variant="outline" size="sm" className="rounded-xl">Edit Profile</Button>
            <Button variant="ghost" size="sm" className="rounded-xl text-muted-foreground">Privacy Settings</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

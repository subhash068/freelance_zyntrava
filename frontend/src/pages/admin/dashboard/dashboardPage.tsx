import { useState, useEffect } from 'react'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card'
import { 
  Users, 
  Search, 
  Briefcase, 
  TrendingUp,
  Clock,
  ArrowUpRight,
  ChevronRight
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { supabase } from '@/lib/supabase'

export default function AdminDashboardPage() {
  const [stats, setStats] = useState<any[]>([])
  const [recentLeads, setRecentLeads] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchAdminData() {
      setLoading(true)
      
      const [leadsRes, auditsRes, projectsRes, recentLeadsRes] = await Promise.all([
        supabase.from('leads').select('*', { count: 'exact', head: true }),
        supabase.from('audit_reports').select('*', { count: 'exact', head: true }),
        supabase.from('projects').select('*', { count: 'exact', head: true }),
        supabase.from('leads').select('*').order('created_at', { ascending: false }).limit(5)
      ])

      const newStats = [
        { label: 'Total Leads', value: leadsRes.count || 0, icon: Users, color: 'text-blue-500', bg: 'bg-blue-500/10' },
        { label: 'Audit Requests', value: auditsRes.count || 0, icon: Search, color: 'text-purple-500', bg: 'bg-purple-500/10' },
        { label: 'Active Projects', value: projectsRes.count || 0, icon: Briefcase, color: 'text-emerald-500', bg: 'bg-emerald-500/10' },
        { label: 'Conversion Rate', value: '12%', icon: TrendingUp, color: 'text-orange-500', bg: 'bg-orange-500/10' },
      ]

      setStats(newStats)
      if (recentLeadsRes.data) setRecentLeads(recentLeadsRes.data)
      setLoading(false)
    }

    fetchAdminData()
  }, [])

  if (loading) return (
    <div className="flex items-center justify-center p-20">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
    </div>
  )

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <Card key={stat.label} className="border-none bg-card/50 backdrop-blur-md">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className={`p-2 rounded-lg ${stat.bg}`}>
                  <stat.icon className={`w-5 h-5 ${stat.color}`} />
                </div>
                <span className="text-xs font-medium text-emerald-500 flex items-center">
                  +2.5% <ArrowUpRight size={12} className="ml-1" />
                </span>
              </div>
              <div className="text-2xl font-bold">{stat.value}</div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2 border-none bg-card/50 backdrop-blur-md">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Recent Leads</CardTitle>
            <Link to="/admin/leads">
              <span className="text-sm text-primary hover:underline flex items-center">
                View all <ChevronRight size={14} />
              </span>
            </Link>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentLeads?.map((lead) => (
                <div key={lead.id} className="flex items-center justify-between p-4 rounded-xl bg-muted/30 border border-border/50 hover:border-primary/30 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center font-bold text-primary">
                      {lead.name?.[0] || 'L'}
                    </div>
                    <div>
                      <div className="font-medium">{lead.name}</div>
                      <div className="text-xs text-muted-foreground">{lead.service} • {new Date(lead.created_at).toLocaleDateString()}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="px-2 py-1 rounded-full bg-blue-500/10 text-blue-500 text-[10px] font-bold uppercase tracking-wider">
                      {lead.status}
                    </span>
                  </div>
                </div>
              ))}
              {!recentLeads?.length && (
                <div className="text-center py-12 text-muted-foreground">No leads found yet.</div>
              )}
            </div>
          </CardContent>
        </Card>

        <Card className="border-none bg-card/50 backdrop-blur-md">
          <CardHeader>
            <CardTitle>Agency Status</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {[
                { label: 'Server Load', value: '24%', color: 'bg-emerald-500' },
                { label: 'Vercel Deployment', value: 'Healthy', color: 'bg-emerald-500' },
                { label: 'Database Sync', value: 'Active', color: 'bg-emerald-500' },
                { label: 'Audit Engine', value: 'Idle', color: 'bg-blue-500' },
              ].map((item) => (
                <div key={item.label} className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">{item.label}</span>
                    <span className="font-medium">{item.value}</span>
                  </div>
                  <div className="h-1.5 w-full bg-muted rounded-full overflow-hidden">
                    <div className={`h-full ${item.color} w-full`} />
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-12 flex items-center justify-center p-6 border-t border-border/50">
              <Clock className="w-4 h-4 text-muted-foreground mr-2" />
              <span className="text-xs text-muted-foreground">Last updated: {new Date().toLocaleTimeString()}</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

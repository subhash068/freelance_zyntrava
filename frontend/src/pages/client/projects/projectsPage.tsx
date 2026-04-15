import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Card, CardHeader, CardContent } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { 
  Rocket, 
  Clock, 
  CheckCircle2, 
  Layers,
  ExternalLink,
  MessageSquare
} from 'lucide-react'
import { supabase } from '@/lib/supabase'
import { useAuth } from '@/store/useAuth'

export default function ClientProjectsPage() {
  const { user } = useAuth()
  const [projects, setProjects] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchProjects() {
      if (!user) return
      setLoading(true)
      const { data } = await supabase
        .from('projects')
        .select('*')
        .eq('client_id', user.id)
        .order('created_at', { ascending: false })
      
      if (data) setProjects(data)
      setLoading(false)
    }

    fetchProjects()
  }, [user])

  if (loading) return (
    <div className="flex items-center justify-center p-20">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
    </div>
  )

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <p className="text-muted-foreground">Track the progress and status of your active and completed projects.</p>
        <Button size="sm" variant="outline">
          <MessageSquare className="w-4 h-4 mr-2" /> Support Chat
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects?.map((project) => (
          <Card key={project.id} className="border-none bg-card/50 backdrop-blur-md overflow-hidden group">
            <div className="h-40 bg-muted relative overflow-hidden">
              {project.image_url ? (
                <img 
                  src={project.image_url} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform group-hover:scale-105" 
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-primary/5">
                  <Rocket className="w-12 h-12 text-primary/20" />
                </div>
              )}
              <div className="absolute top-3 right-3">
                <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider backdrop-blur-md border ${
                  project.status === 'ongoing' ? 'bg-blue-500/20 text-blue-400 border-blue-500/30' :
                  project.status === 'completed' ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30' :
                  'bg-orange-500/20 text-orange-400 border-orange-500/30'
                }`}>
                  {project.status}
                </span>
              </div>
            </div>

            <CardContent className="p-6">
              <h3 className="text-xl font-bold mb-4 group-hover:text-primary transition-colors">{project.title}</h3>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Progress</span>
                  <span className="font-bold">{project.status === 'completed' ? '100%' : '65%'}</span>
                </div>
                <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
                  <div className={`h-full bg-primary transition-all duration-1000 ${project.status === 'completed' ? 'w-full' : 'w-2/3'}`} />
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-1.5">
                {project.tech_stack?.map((tech: string) => (
                  <span key={tech} className="text-[10px] px-2 py-0.5 rounded bg-white/5 border border-white/10 text-muted-foreground uppercase tracking-tight">
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex items-center justify-between mt-8 pt-4 border-t border-border/50">
                <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <Clock size={12} />
                  <span>Update: {new Date(project.created_at).toLocaleDateString()}</span>
                </div>
                <Button size="sm" variant="ghost" className="h-8">
                  View Specs <ExternalLink size={14} className="ml-1" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}

        {!projects?.length && (
          <div className="col-span-full py-20 text-center glass rounded-2xl">
            <Rocket className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-20" />
            <h3 className="text-xl font-bold mb-2">Ready to launch?</h3>
            <p className="text-muted-foreground max-w-sm mx-auto">You haven't started any projects with us yet. Explore our services to get your next big idea off the ground.</p>
            <Link to="/services">
              <Button className="mt-6">Explore Services</Button>
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}

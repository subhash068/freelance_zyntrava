import { createClient } from '@/lib/supabase/server'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { 
  Briefcase, 
  Plus, 
  ExternalLink, 
  Users, 
  Clock,
  MoreVertical,
  Layers,
  CheckCircle2
} from 'lucide-react'
import { Link } from 'react-router-dom';

export default async function AdminProjectsPage() {
  const supabase = await createClient()

  // Fetch projects with client profile info
  const { data: projects } = await supabase
    .from('projects')
    .select(`
      *,
      profiles:client_id (
        full_name,
        email
      )
    `)
    .order('created_at', { ascending: false })

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <p className="text-muted-foreground">Monitor client projects, track status, and manage assignments.</p>
        <Button size="sm">
          <Plus className="w-4 h-4 mr-2" /> New Project
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {projects?.map((project) => (
          <Card key={project.id} className="border-none bg-card/50 backdrop-blur-md overflow-hidden group">
            <div className="h-32 bg-muted relative overflow-hidden">
              {project.image_url ? (
                <img 
                  src={project.image_url} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform group-hover:scale-105" 
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-primary/5">
                  <Briefcase className="w-8 h-8 text-primary/20" />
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
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-lg font-bold group-hover:text-primary transition-colors">{project.title}</h3>
                  <div className="flex items-center gap-2 mt-1">
                    <Users size={12} className="text-muted-foreground" />
                    <span className="text-xs text-muted-foreground">
                      {project.profiles?.full_name || 'Unassigned'}
                    </span>
                  </div>
                </div>
                <button className="p-1 hover:bg-muted rounded-md transition-colors">
                  <MoreVertical size={16} className="text-muted-foreground" />
                </button>
              </div>

              <p className="text-sm text-muted-foreground line-clamp-2 mb-6">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-1.5 mb-6">
                {project.tech_stack?.map((tech: string) => (
                  <span key={tech} className="text-[10px] px-2 py-0.5 rounded bg-white/5 border border-white/10 text-muted-foreground uppercase tracking-tight">
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-border/50">
                <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <Clock size={12} />
                  <span>{new Date(project.created_at).toLocaleDateString()}</span>
                </div>
                <Button variant="ghost" size="sm" className="h-8 text-xs">
                  Details <ChevronRight size={14} className="ml-1" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}

        {/* Empty State */}
        {!projects?.length && (
          <div className="col-span-full py-20 text-center glass rounded-2xl">
            <Briefcase className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-20" />
            <h3 className="text-xl font-bold mb-2">No projects started</h3>
            <p className="text-muted-foreground max-w-sm mx-auto">Create a new project and assign it to a client to get started with the delivery phase.</p>
            <Button className="mt-6">Create Your First Project</Button>
          </div>
        )}
      </div>
    </div>
  )
}

function ChevronRight({ size = 16, className = "" }) {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      width={size} 
      height={size} 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
    >
      <path d="m9 18 6-6-6-6"/>
    </svg>
  )
}

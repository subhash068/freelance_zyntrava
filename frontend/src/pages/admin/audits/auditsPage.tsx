import { createClient } from '@/lib/supabase/server'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { 
  Globe, 
  ExternalLink, 
  FileEdit, 
  CheckCircle2, 
  Clock,
  Search,
  AlertCircle
} from 'lucide-react'

export default async function AdminAuditsPage() {
  const supabase = await createClient()

  const { data: audits } = await supabase
    .from('audit_reports')
    .select('*')
    .order('created_at', { ascending: false })

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <p className="text-muted-foreground">Review and generate reports for website audit requests.</p>
        <div className="relative w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input 
            type="text" 
            placeholder="Search URLs..." 
            className="w-full pl-10 pr-4 py-2 bg-muted/50 border border-border/50 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {audits?.map((audit) => (
          <Card key={audit.id} className="border-none bg-card/50 backdrop-blur-md hover:ring-1 hover:ring-primary/30 transition-all">
            <CardContent className="p-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="flex items-start gap-4">
                  <div className={`p-3 rounded-xl ${
                    audit.status === 'pending' ? 'bg-orange-500/10 text-orange-500' :
                    audit.status === 'reviewed' ? 'bg-blue-500/10 text-blue-500' :
                    'bg-emerald-500/10 text-emerald-500'
                  }`}>
                    {audit.status === 'pending' ? <Clock size={24} /> : 
                     audit.status === 'reviewed' ? <FileEdit size={24} /> : 
                     <CheckCircle2 size={24} />}
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="text-lg font-bold">{audit.website_url}</h3>
                      <a href={audit.website_url} target="_blank" rel="noopener noreferrer">
                        <ExternalLink size={14} className="text-muted-foreground hover:text-primary transition-colors" />
                      </a>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <span>Requested {new Date(audit.created_at).toLocaleDateString()}</span>
                      <span className="flex items-center gap-1">
                        <Globe size={12} /> Public Request
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="text-right mr-4 hidden md:block">
                    <div className="text-sm font-medium">Status: <span className="capitalize">{audit.status}</span></div>
                    <div className="text-xs text-muted-foreground">Last updated {new Date(audit.created_at).toLocaleDateString()}</div>
                  </div>
                  <Button variant="outline" size="sm">
                    {audit.status === 'pending' ? 'Start Review' : 'Edit Report'}
                  </Button>
                  <Button size="sm">
                    {audit.status === 'completed' ? 'View Report' : 'Complete Audit'}
                  </Button>
                </div>
              </div>
              
              {audit.status === 'pending' && (
                <div className="mt-4 p-3 bg-orange-500/5 border border-orange-500/10 rounded-lg flex items-center gap-2 text-sm text-orange-500 italic">
                  <AlertCircle size={14} /> This request has been waiting for more than 24 hours.
                </div>
              )}
            </CardContent>
          </Card>
        ))}
        {!audits?.length && (
          <div className="text-center py-20 glass rounded-2xl">
            <Search className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-20" />
            <h3 className="text-xl font-bold mb-2">No audit requests found</h3>
            <p className="text-muted-foreground">When users request a free audit on your landing page, they'll appear here.</p>
          </div>
        )}
      </div>
    </div>
  )
}

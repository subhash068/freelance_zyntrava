import { useState, useEffect } from 'react'
import { Card, CardHeader, CardContent } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { 
  Search, 
  ExternalLink, 
  Download, 
  FileText,
  Clock,
  CheckCircle2,
  AlertTriangle
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { supabase } from '@/lib/supabase'
import { useAuth } from '@/store/useAuth'

export default function ClientAuditsPage() {
  const { user } = useAuth()
  const [audits, setAudits] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchAudits() {
      if (!user) return
      setLoading(true)
      const { data } = await supabase
        .from('audit_reports')
        .select('*')
        .eq('client_id', user.id)
        .order('created_at', { ascending: false })
      
      if (data) setAudits(data)
      setLoading(false)
    }

    fetchAudits()
  }, [user])

  if (loading) return (
    <div className="flex items-center justify-center p-20">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
    </div>
  )

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <p className="text-muted-foreground">Access and download your technical website audit reports.</p>
        <Link to="/audit">
          <Button size="sm">
            <Search className="w-4 h-4 mr-2" /> New Request
          </Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {audits?.map((audit) => (
          <Card key={audit.id} className="border-none bg-card/50 backdrop-blur-md hover:ring-1 hover:ring-primary/30 transition-all">
            <CardContent className="p-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="flex items-start gap-4">
                  <div className={`p-3 rounded-xl ${
                    audit.status === 'completed' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-orange-500/10 text-orange-500'
                  }`}>
                    {audit.status === 'completed' ? <CheckCircle2 size={24} /> : <Clock size={24} />}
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
                      {audit.status === 'completed' && (
                        <span className="flex items-center gap-1 text-emerald-500">
                           <CheckCircle2 size={12} /> Ready for Review
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  {audit.status === 'completed' ? (
                    <>
                      <Button variant="outline" size="sm">
                        <Download className="w-4 h-4 mr-2" /> PDF
                      </Button>
                      <Button size="sm">
                        <FileText className="w-4 h-4 mr-2" /> Interactive Report
                      </Button>
                    </>
                  ) : (
                    <div className="flex items-center gap-2 px-4 py-2 bg-muted/50 rounded-lg">
                      <Clock size={16} className="text-muted-foreground animate-pulse" />
                      <span className="text-sm font-medium text-muted-foreground">In Review</span>
                    </div>
                  )}
                </div>
              </div>

              {audit.status === 'completed' && audit.issues_json?.length > 0 && (
                <div className="mt-6 pt-6 border-t border-border/50 grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="flex items-center gap-3 p-3 rounded-lg bg-red-500/5 border border-red-500/10">
                    <AlertTriangle className="text-red-500 w-5 h-5" />
                    <div className="text-xs">
                      <div className="font-bold text-red-500">{audit.issues_json.length} Critical Issues</div>
                      <div className="text-muted-foreground">Requiring immediate attention</div>
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        ))}

        {!audits?.length && (
          <div className="text-center py-20 glass rounded-2xl">
            <Search className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-20" />
            <h3 className="text-xl font-bold mb-2">No audits found</h3>
            <p className="text-muted-foreground max-w-sm mx-auto">Get a free teardown of your website's health, security, and performance. Standardized reports generated by our experts.</p>
            <Link to="/audit">
              <Button className="mt-6">Request Your First Audit</Button>
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}

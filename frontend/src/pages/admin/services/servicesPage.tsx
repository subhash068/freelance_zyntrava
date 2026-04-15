import { createClient } from '@/lib/supabase/server'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { 
  Plus, 
  Settings, 
  Trash2, 
  Edit3,
  CheckCircle2,
  DollarSign,
  Layers
} from 'lucide-react'

export default async function AdminServicesPage() {
  const supabase = await createClient()

  const { data: services } = await supabase
    .from('services')
    .select('*')
    .order('created_at', { ascending: false })

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <p className="text-muted-foreground">Define and manage your agency's service offerings and pricing packages.</p>
        <Button size="sm">
          <Plus className="w-4 h-4 mr-2" /> Add Service
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {services?.map((service) => (
          <Card key={service.id} className="border-none bg-card/50 backdrop-blur-md hover:ring-1 hover:ring-primary/30 transition-all group">
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-6">
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                    <Layers size={24} />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold">{service.name}</h3>
                    <div className="flex items-center gap-1.5 text-emerald-500 font-medium text-sm">
                      <DollarSign size={14} />
                      <span>{service.price ? `${service.price}` : 'Custom Pricing'}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  <button className="p-2 hover:bg-muted rounded-lg transition-colors text-muted-foreground hover:text-foreground">
                    <Edit3 size={18} />
                  </button>
                  <button className="p-2 hover:bg-destructive/10 rounded-lg transition-colors text-muted-foreground hover:text-destructive">
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>

              <p className="text-sm text-muted-foreground mb-6 line-clamp-2">
                {service.description}
              </p>

              <div className="space-y-2">
                <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground/50">Core Features</span>
                <div className="grid grid-cols-2 gap-2">
                  {service.features?.map((feature: string, i: number) => (
                    <div key={i} className="flex items-center gap-2 text-xs text-foreground/80">
                      <CheckCircle2 size={14} className="text-primary" />
                      <span className="truncate">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}

        {!services?.length && (
          <div className="col-span-full py-20 text-center glass rounded-2xl">
            <Layers className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-20" />
            <h3 className="text-xl font-bold mb-2">No services defined</h3>
            <p className="text-muted-foreground max-w-sm mx-auto">Populate your agency offerings to show them on the public landing page and dashboards.</p>
            <Button className="mt-6 font-medium">Create Service Template</Button>
          </div>
        )}
      </div>
    </div>
  )
}

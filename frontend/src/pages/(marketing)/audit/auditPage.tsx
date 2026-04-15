'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card'
import { CheckCircle2, Loader2, Globe, Rocket, Shield, Search, Zap } from 'lucide-react'

export default function AuditPage() {
  const [url, setUrl] = useState('')
  const [email, setEmail] = useState('')
  const [name, setName] = useState('')
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    try {
      const supabase = createClient()
      // 1. Store the audit report request
      const { error: auditError } = await supabase
        .from('audit_reports')
        .insert([{ website_url: url, status: 'pending' }])

      if (auditError) throw auditError

      // 2. Store as a lead
      const { error: leadError } = await supabase
        .from('leads')
        .insert([{ 
          name, 
          email, 
          message: `Free Audit Requested for: ${url}`, 
          service: 'Audit' 
        }])

      if (leadError) throw leadError

      setSubmitted(true)
    } catch (err: any) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  if (submitted) {
    return (
      <div className="container mx-auto px-4 py-32 flex items-center justify-center">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center glass p-12 rounded-3xl max-w-xl"
        >
          <div className="w-20 h-20 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="w-10 h-10 text-primary" />
          </div>
          <h1 className="text-3xl font-bold mb-4">Request Received!</h1>
          <p className="text-muted-foreground text-lg mb-8">
            Thank you, {name.split(' ')[0]}. Our analysts are now reviewing <span className="text-primary font-medium">{url}</span>. 
            We'll send your comprehensive report to <span className="text-primary font-medium">{email}</span> within 24-48 hours.
          </p>
          <Button onClick={() => setSubmitted(false)}>Submit Another Site</Button>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-20">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-bold mb-6"
          >
            Free Website <span className="gradient-text">Audit</span>
          </motion.h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Get a professional teardown of your site's performance, SEO, and security vulnerabilities. No credit card required.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card className="glass p-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Your Full Name</label>
                  <Input 
                    placeholder="John Doe" 
                    required 
                    value={name} 
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Business Email</label>
                  <Input 
                    type="email" 
                    placeholder="john@company.com" 
                    required 
                    value={email} 
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Website URL</label>
                  <div className="relative">
                    <Globe className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input 
                      placeholder="https://yourwebsite.com" 
                      className="pl-10" 
                      required 
                      value={url} 
                      onChange={(e) => setUrl(e.target.value)}
                    />
                  </div>
                </div>

                {error && (
                  <div className="p-3 rounded-md bg-destructive/10 text-destructive text-sm text-center">
                    {error}
                  </div>
                )}

                <Button type="submit" className="w-full text-lg h-12" disabled={loading}>
                  {loading ? <Loader2 className="w-5 h-5 animate-spin mr-2" /> : null}
                  Analyze My Website
                </Button>
                <p className="text-[10px] text-center text-muted-foreground">
                  By submitting, you agree to our Terms and privacy policy. 
                  We value your privacy and hate spam as much as you do.
                </p>
              </form>
            </Card>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="space-y-8"
          >
            <div>
              <h3 className="text-2xl font-bold mb-6">What's included in the report?</h3>
              <div className="space-y-6">
                {[
                  { 
                    title: 'Core Web Vitals', 
                    desc: 'Speed and responsiveness measurements across desktop and mobile.',
                    icon: <Zap className="w-6 h-6 text-primary" />
                  },
                  { 
                    title: 'Technical SEO', 
                    desc: 'Indexability, meta tags, and schema markup verification.',
                    icon: <Search className="w-6 h-6 text-primary" />
                  },
                  { 
                    title: 'Security Scan', 
                    desc: 'Detection of SSL issues, header vulnerabilities, and script risks.',
                    icon: <Shield className="w-6 h-6 text-primary" />
                  },
                  { 
                    title: 'Conversion Analysis', 
                    desc: 'UX improvements to reduce bounce rates and increase sales.',
                    icon: <Rocket className="w-6 h-6 text-primary" />
                  }
                ].map((item, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="mt-1">{item.icon}</div>
                    <div>
                      <h4 className="font-bold">{item.title}</h4>
                      <p className="text-sm text-muted-foreground">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-primary/10 border border-primary/20 rounded-2xl p-6">
              <p className="text-sm italic font-medium">
                "{name || 'Our'} clients typically see a 30% increase in performance scores within 7 days of implementing our audit recommendations."
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

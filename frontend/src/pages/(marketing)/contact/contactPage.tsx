'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card'
import { 
  Mail, 
  MessageSquare, 
  Send, 
  MapPin, 
  Phone,
  CheckCircle2,
  Loader2,
  Globe
} from 'lucide-react'

export default function ContactPage() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [service, setService] = useState('Development')
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    try {
      const supabase = createClient()
      const { error: leadError } = await supabase.from('leads').insert([{ 
        name, 
        email, 
        message, 
        service,
        status: 'new'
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
          <div className="w-20 h-20 bg-emerald-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="w-10 h-10 text-emerald-500" />
          </div>
          <h1 className="text-3xl font-bold mb-4">Message Sent!</h1>
          <p className="text-muted-foreground text-lg mb-8">
            Thank you, {name.split(' ')[0]}. We've received your inquiry and one of our experts will get back to you at <span className="text-primary font-medium">{email}</span> within 24 hours.
          </p>
          <Button onClick={() => setSubmitted(false)}>Send Another Message</Button>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-20">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-bold mb-6"
          >
            Let's <span className="gradient-text">Connect</span>
          </motion.h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Ready to take your digital products to the next level? Fill out the form below or reach out directly.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact Info */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="space-y-8"
          >
            <div className="glass p-8 rounded-3xl space-y-8">
              <h3 className="text-2xl font-bold mb-6">Contact Information</h3>
              
              <div className="flex items-start gap-4">
                <div className="p-3 bg-primary/10 rounded-xl text-primary">
                  <Mail size={24} />
                </div>
                <div>
                  <div className="font-bold">Email Us</div>
                  <p className="text-muted-foreground text-sm">hello@agencypro.com</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 bg-primary/10 rounded-xl text-primary">
                  <Phone size={24} />
                </div>
                <div>
                  <div className="font-bold">Call Us</div>
                  <p className="text-muted-foreground text-sm">+1 (555) 123-4567</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 bg-primary/10 rounded-xl text-primary">
                  <MapPin size={24} />
                </div>
                <div>
                  <div className="font-bold">Visit Our Lab</div>
                  <p className="text-muted-foreground text-sm">123 Tech Avenue, Silicon Valley, CA</p>
                </div>
              </div>

              <div className="pt-8 border-t border-white/5 space-y-4">
                <h4 className="font-bold text-sm uppercase tracking-widest text-muted-foreground/50">Follow Us</h4>
                <div className="flex gap-4">
                  {['Twitter', 'LinkedIn', 'GitHub'].map(social => (
                    <button key={social} className="text-sm font-medium hover:text-primary transition-colors">{social}</button>
                  ))}
                </div>
              </div>
            </div>

            <div className="bg-primary/10 border border-primary/20 p-8 rounded-3xl">
              <h4 className="font-bold mb-2 flex items-center gap-2">
                <Globe className="w-5 h-5 text-primary" />
                Global Presence
              </h4>
              <p className="text-sm text-muted-foreground">
                We work with clients worldwide, providing high-speed digital delivery across all time zones.
              </p>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="lg:col-span-2"
          >
            <Card className="glass p-8 border-none">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium ml-1">Your Name</label>
                    <Input 
                      placeholder="John Doe" 
                      required 
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium ml-1">Your Email</label>
                    <Input 
                      type="email" 
                      placeholder="john@company.com" 
                      required 
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium ml-1">Interested In</label>
                  <select 
                    className="w-full h-10 px-3 py-2 bg-background/50 border border-input rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-ring transition-all"
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                  >
                    <option>Web Development</option>
                    <option>Cybersecurity Audit</option>
                    <option>SEO Strategy</option>
                    <option>Full Retainer</option>
                    <option>Other</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium ml-1">How can we help?</label>
                  <textarea 
                    className="w-full min-h-[150px] px-3 py-2 bg-background/50 border border-input rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-ring transition-all"
                    placeholder="Tell us about your project or inquiry..."
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                  />
                </div>

                {error && (
                  <div className="p-3 rounded-md bg-destructive/10 text-destructive text-sm text-center">
                    {error}
                  </div>
                )}

                <Button type="submit" className="w-full h-12 text-lg" disabled={loading}>
                  {loading ? <Loader2 className="w-5 h-5 animate-spin mr-2" /> : <Send className="w-5 h-5 mr-2" />}
                  Send Message
                </Button>
              </form>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

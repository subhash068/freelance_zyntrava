import { motion } from 'framer-motion'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { CheckCircle2, Rocket, Shield, Search, Code, Globe, Zap } from 'lucide-react'
import { Link } from 'react-router-dom';

const services = [
  {
    title: 'Full-Stack Development',
    description: 'Bespoke web applications built with speed, scalability, and security at their core.',
    icon: <Code className="w-10 h-10 text-primary" />,
    price: 'Starting at $5,000',
    features: [
      'Next.js / React Architecture',
      'Custom API Development',
      'Database Design (Supabase/Postgres)',
      'Third-party Integrations',
      'Responsive Mobile-First UI'
    ]
  },
  {
    title: 'Enterprise Security',
    description: 'Protect your digital assets with our comprehensive cybersecurity solutions and audits.',
    icon: <Shield className="w-10 h-10 text-primary" />,
    price: 'Starting at $3,500',
    features: [
      'Penetration Testing',
      'Vulnerability Assessments',
      'Secure Auth Implementation',
      'Data Encryption Standards',
      'Compliance Consulting'
    ]
  },
  {
    title: 'SEO & Performance',
    description: 'Dominate search rankings and deliver lightning-fast experiences to your users.',
    icon: <Search className="w-10 h-10 text-primary" />,
    price: 'Starting at $2,000',
    features: [
      'Technical SEO Audits',
      'Keyword Strategy',
      'Core Web Vitals Optimization',
      'Content Architecture',
      'Performance Monitoring'
    ]
  }
]

export default function ServicesPage() {
  return (
    <div className="container mx-auto px-4 py-20">
      <div className="text-center mb-20">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-6xl font-bold mb-6"
        >
          Our <span className="gradient-text">Services</span>
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-xl text-muted-foreground max-w-2xl mx-auto"
        >
          We provide high-impact digital solutions that help modern businesses grow, secure their data, and outperform the competition.
        </motion.p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
        {services.map((service, i) => (
          <motion.div
            key={service.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 + 0.2 }}
          >
            <Card className="h-full glass flex flex-col hover:border-primary/50 transition-all duration-300">
              <CardHeader>
                <div className="mb-4 p-3 bg-primary/10 w-fit rounded-lg">
                  {service.icon}
                </div>
                <CardTitle className="text-2xl">{service.title}</CardTitle>
                <CardDescription className="text-lg">
                  {service.description}
                </CardDescription>
              </CardHeader>
              <CardContent className="flex-1">
                <div className="mb-6">
                  <span className="text-sm font-semibold text-primary uppercase tracking-wider">Features</span>
                </div>
                <ul className="space-y-4 mb-8">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-start text-sm">
                      <CheckCircle2 className="w-5 h-5 text-primary mr-3 shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <div className="p-6 pt-0 mt-auto">
                <div className="text-xl font-bold mb-4">{service.price}</div>
                <Link to="/contact">
                  <Button className="w-full">Get Started</Button>
                </Link>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      <section className="glass rounded-3xl p-12 text-center">
        <h2 className="text-3xl font-bold mb-4">Don't see what you're looking for?</h2>
        <p className="text-muted-foreground mb-8 text-lg">
          We offer custom retainers and tailored solutions for complex web ecosystems. Let's discuss your requirements.
        </p>
        <Link to="/contact">
          <Button variant="outline" size="lg">Schedule a Strategy Call</Button>
        </Link>
      </section>
    </div>
  )
}

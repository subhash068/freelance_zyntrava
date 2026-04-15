import { motion } from 'framer-motion'
import { Button } from '@/components/ui/Button'
import { Card, CardContent } from '@/components/ui/Card'
import { 
  Users, 
  Target, 
  Award, 
  ShieldCheck, 
  Code2, 
  Search, 
  CheckCircle2,
  Rocket
} from 'lucide-react'
import { Link } from 'react-router-dom';

const values = [
  {
    title: 'Security First',
    description: 'We believe security is not an afterthought, but the foundation of every line of code.',
    icon: <ShieldCheck className="w-8 h-8 text-primary" />
  },
  {
    title: 'Performance Obsessed',
    description: 'Milliseconds matter. We optimize for speed to ensure the best user experience and SEO.',
    icon: <Rocket className="w-8 h-8 text-primary" />
  },
  {
    title: 'Scalable Growth',
    description: 'Our solutions are built to grow with you, from startup to enterprise-grade complexity.',
    icon: <Target className="w-8 h-8 text-primary" />
  }
]

export default function AboutPage() {
  return (
    <div className="flex flex-col gap-24 pb-24">
      {/* Hero */}
      <section className="container mx-auto px-4 pt-20 text-center">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-6xl font-bold mb-6"
        >
          Building the Future of the <span className="gradient-text">Secure Web</span>
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-xl text-muted-foreground max-w-3xl mx-auto"
        >
          Zyntrava Solutions is a boutique digital engineering agency specializing in high-performance web development, cybersecurity audits, data-driven SEO strategies and enterprise-grade architecture.
        </motion.p>
      </section>

      {/* Values */}
      <section className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {values.map((value, i) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 + 0.2 }}
            >
              <Card className="glass h-full">
                <CardContent className="p-8">
                  <div className="mb-6">{value.icon}</div>
                  <h3 className="text-xl font-bold mb-4">{value.title}</h3>
                  <p className="text-muted-foreground">{value.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Skills / Expertise */}
      <section className="bg-white/5 py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-5xl font-bold mb-6">Our Expertise in Numbers</h2>
              <p className="text-muted-foreground text-lg mb-10">
                We combine deep technical expertise with a business-first mindset. Our team consists of QA experts, SEO masterminds, full-stack developers, and certified security researchers.
              </p>
              <div className="grid grid-cols-2 gap-8">
                {[
                  { label: 'Successful Projects', val: '150+' },
                  { label: 'Security Audits', val: '500+' },
                  { label: 'Optimized Pages', val: '10k+' },
                  { label: 'Tech Stack Experts', val: '12' },
                ].map((stat) => (
                  <div key={stat.label}>
                    <div className="text-4xl font-bold text-primary mb-1">{stat.val}</div>
                    <div className="text-sm text-muted-foreground font-medium uppercase tracking-wider">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                { title: 'Fullstack Dev', icon: <Code2 className="text-blue-400" /> },
                { title: 'Cloud Security', icon: <ShieldCheck className="text-emerald-400" /> },
                { title: 'Technical SEO', icon: <Search className="text-purple-400" /> },
                { title: 'QA Testing', icon: <CheckCircle2 className="text-orange-400" /> },
              ].map((skill, i) => (
                <div key={i} className="glass p-6 rounded-2xl flex items-center gap-4 border-white/5">
                  <div className="p-3 bg-white/5 rounded-lg">{skill.icon}</div>
                  <span className="font-bold">{skill.title}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="container mx-auto px-4 text-center">
        <div className="glass p-16 rounded-3xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Want to work with us?</h2>
          <p className="text-muted-foreground mb-10 max-w-xl mx-auto">
            Whether you have a specific project in mind or just want to discuss your digital strategy, we're here to help.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/contact">
              <Button size="lg" className="px-10 rounded-full font-bold">Start a Conversation</Button>
            </Link>
            <Link to="/portfolio">
              <Button variant="outline" size="lg" className="px-10 rounded-full font-bold">View Our Work</Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

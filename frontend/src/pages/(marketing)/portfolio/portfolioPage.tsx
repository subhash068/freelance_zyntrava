'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Button } from '@/components/ui/Button'
import { Card, CardContent } from '@/components/ui/Card'
import { ChevronRight, ExternalLink } from 'lucide-react'

const categories = ['All', 'Web App', 'Security', 'SEO', 'Mobile']

const projects = [
  {
    id: 1,
    title: 'Fintech Pro Dashboard',
    description: 'A high-performance trading platform with real-time analytics and secure vault integration.',
    category: 'Web App',
    image: 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&q=80&w=1200',
    stats: ['Next.js', 'PostgreSQL', 'Real-time']
  },
  {
    id: 2,
    title: 'Pulse E-commerce',
    description: 'A lifestyle brand store with optimized checkouts and technical SEO dominance.',
    category: 'SEO',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=1200',
    stats: ['99 PageSpeed', '24% Conversion', 'SEO Boost']
  },
  {
    id: 3,
    title: 'SecureNet Gateway',
    description: 'Custom implementation of zero-trust architecture for a regional bank.',
    category: 'Security',
    image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=1200',
    stats: ['Zero Trust', 'AES-256', 'Audited']
  },
  {
    id: 4,
    title: 'Logistics Tracker',
    description: 'Real-time fleet tracking and optimization tool for a global shipping company.',
    category: 'Web App',
    image: 'https://images.unsplash.com/photo-1494412574743-019475a7608d?auto=format&fit=crop&q=80&w=1200',
    stats: ['GPS Sync', 'Next.js', 'Cloud Run']
  },
  {
    id: 5,
    title: 'Crypto Wallet v2',
    description: 'A multi-chain crypto wallet with a focus on biometrics and recovery phrases.',
    category: 'Security',
    image: 'https://images.unsplash.com/photo-1621761191319-c6fb62004040?auto=format&fit=crop&q=80&w=1200',
    stats: ['Biometrics', 'Web3', 'Hardware-Ready']
  },
  {
    id: 6,
    title: 'Global News Feed',
    description: 'A high-traffic content platform with dynamic caching and personalized feeds.',
    category: 'SEO',
    image: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&q=80&w=1200',
    stats: ['Dynamic Cache', 'Global Edge', 'AMP Ready']
  }
]

export default function PortfolioPage() {
  const [activeCategory, setActiveCategory] = useState('All')

  const filteredProjects = activeCategory === 'All' 
    ? projects 
    : projects.filter(p => p.category === activeCategory)

  return (
    <div className="container mx-auto px-4 py-20">
      <div className="text-center mb-16">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-6xl font-bold mb-6"
        >
          Our <span className="gradient-text">Portfolio</span>
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-xl text-muted-foreground max-w-2xl mx-auto"
        >
          Explore our successful implementations across development, security, and digital performance.
        </motion.p>
      </div>

      <div className="flex flex-wrap justify-center gap-2 mb-12">
        {categories.map((category) => (
          <Button
            key={category}
            variant={activeCategory === category ? 'primary' : 'outline'}
            onClick={() => setActiveCategory(category)}
            className="rounded-full"
            size="sm"
          >
            {category}
          </Button>
        ))}
      </div>

      <motion.div 
        layout
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
      >
        <AnimatePresence mode='popLayout'>
          {filteredProjects.map((project) => (
            <motion.div
              key={project.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
            >
              <Card className="glass h-full overflow-hidden group cursor-pointer border-transparent hover:border-primary/50 transition-all">
                <div className="relative aspect-video overflow-hidden">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <Button variant="secondary" size="sm">
                      View Details <ExternalLink className="ml-2 w-4 h-4" />
                    </Button>
                  </div>
                  <div className="absolute top-4 left-4">
                    <span className="bg-primary/90 text-white text-[10px] font-bold uppercase tracking-widest px-2 py-1 rounded">
                      {project.category}
                    </span>
                  </div>
                </div>
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">{project.title}</h3>
                  <p className="text-muted-foreground text-sm mb-6">{project.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.stats.map(stat => (
                      <span key={stat} className="text-[10px] bg-white/5 border border-white/10 px-2 py-1 rounded text-muted-foreground">
                        {stat}
                      </span>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  )
}

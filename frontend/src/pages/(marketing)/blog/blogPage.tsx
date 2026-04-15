import { motion } from 'framer-motion'
import { Link } from 'react-router-dom';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Calendar, Clock, ChevronRight, Search } from 'lucide-react'
import { Input } from '@/components/ui/Input'

const posts = [
  {
    title: 'How to Secure Your Next.js Application in 2026',
    excerpt: 'Deep dive into CSP, proxy protection, and secure session management for modern SaaS.',
    date: 'April 10, 2026',
    readTime: '8 min read',
    category: 'Security',
    slug: 'secure-nextjs-2026',
    image: 'https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?auto=format&fit=crop&q=80&w=800'
  },
  {
    title: 'The Impact of Core Web Vitals on Conversion Rates',
    excerpt: 'Why performance is not just a technical metric, but a critical business KPI for digital agencies.',
    date: 'April 5, 2026',
    readTime: '6 min read',
    category: 'SEO',
    slug: 'web-vitals-conversion',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800'
  },
  {
    title: 'Enterprise Scalability with Supabase and Postgres',
    excerpt: 'Learning to architect a robust database layer that handles millions of rows across global regions.',
    date: 'March 28, 2026',
    readTime: '10 min read',
    category: 'Development',
    slug: 'enterprise-supabase',
    image: 'https://images.unsplash.com/photo-1558494949-ef010958384e?auto=format&fit=crop&q=80&w=800'
  }
]

export default function BlogArchivePage() {
  return (
    <div className="container mx-auto px-4 py-20">
      <div className="text-center mb-16">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-6xl font-bold mb-6"
        >
          Insights for the <span className="gradient-text">Modern Web</span>
        </motion.h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Articles on performance, security, and digital strategy to help you stay ahead in the tech landscape.
        </p>
      </div>

      <div className="max-w-xl mx-auto mb-12 relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input placeholder="Search articles..." className="pl-10" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
        {posts.map((post, i) => (
          <motion.div
            key={post.slug}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <Link to={`/blog/${post.slug}`}>
              <Card className="glass h-full overflow-hidden group hover:border-primary/50 transition-all cursor-pointer">
                <div className="h-48 overflow-hidden">
                  <img 
                    src={post.image} 
                    alt={post.title} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                <CardHeader>
                  <div className="flex items-center gap-4 text-xs text-muted-foreground mb-3">
                    <span className="bg-primary/10 text-primary px-2 py-1 rounded-md font-bold uppercase tracking-widest">{post.category}</span>
                    <span className="flex items-center gap-1"><Calendar size={12} /> {post.date}</span>
                  </div>
                  <CardTitle className="text-xl group-hover:text-primary transition-colors">{post.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-sm line-clamp-3 mb-6">
                    {post.excerpt}
                  </CardDescription>
                  <div className="flex items-center justify-between text-xs text-muted-foreground font-medium border-t border-white/5 pt-4">
                    <span className="flex items-center gap-1"><Clock size={12} /> {post.readTime}</span>
                    <span className="flex items-center text-primary group-hover:gap-2 transition-all">
                      Read Full Story <ChevronRight size={14} />
                    </span>
                  </div>
                </CardContent>
              </Card>
            </Link>
          </motion.div>
        ))}
      </div>

      <div className="text-center bg-white/5 p-12 rounded-3xl">
        <h3 className="text-2xl font-bold mb-4">Stay updated</h3>
        <p className="text-muted-foreground mb-8">Join our newsletter to receive the latest insights directly in your inbox.</p>
        <form className="max-w-md mx-auto flex gap-2">
          <Input placeholder="Email address" required />
          <Button>Subscribe</Button>
        </form>
      </div>
    </div>
  )
}

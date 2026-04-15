import { useParams } from 'react-router-dom';
import { Button } from '@/components/ui/Button'
import { ArrowLeft, Calendar, Clock, Share2 } from 'lucide-react'
import { Link } from 'react-router-dom';

export default function BlogPostPage() {
  const { slug } = useParams();
  
  // Dummy data for the shell
  const post = {
    title: slug?.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ') || 'Post Not Found',
    content: `
      <p>In today's rapidly evolving digital landscape, staying ahead of the curve is no longer optional—it's a survival requirement. This article explores the critical intersections of modern web performance, advanced security protocols, and sustainable growth strategies.</p>
      <h2>The Core Fundamentals</h2>
      <p>Whether you're building a simple landing page or a complex enterprise SaaS, the fundamentals of the secure web remain the same: integrity, availability, and performance. We'll dive deep into how Next.js 15 and Supabase are redefining these benchmarks.</p>
      <blockquote>"Design is not just what it looks like and feels like. Design is how it works." - Steve Jobs</blockquote>
      <p>Our approach at Zyntrava Solutions is built on this philosophy. We don't just build websites; we architect digital assets that work for your business 24/7 without compromise.</p>
    `,
    date: 'April 10, 2026',
    readTime: '8 min read',
    category: 'Security'
  }

  return (
    <article className="container mx-auto px-4 py-20 max-w-4xl">
      <Link to="/blog">
        <Button variant="ghost" size="sm" className="mb-8 p-0 hover:bg-transparent text-muted-foreground hover:text-primary transition-colors">
          <ArrowLeft className="w-4 h-4 mr-2" /> Back to Blog
        </Button>
      </Link>

      <div className="flex items-center gap-4 text-xs text-muted-foreground mb-6">
        <span className="bg-primary/10 text-primary px-3 py-1 rounded-full font-bold uppercase tracking-widest">{post.category}</span>
        <span className="flex items-center gap-1"><Calendar size={12} /> {post.date}</span>
        <span className="flex items-center gap-1"><Clock size={12} /> {post.readTime}</span>
      </div>

      <h1 className="text-4xl md:text-6xl font-bold mb-8 leading-tight">
        {post.title}
      </h1>

      <div className="flex items-center justify-between py-6 border-y border-white/5 mb-12">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center font-bold text-primary">AP</div>
          <div>
            <div className="text-sm font-bold">Zyntrava Solutions Team</div>
            <div className="text-xs text-muted-foreground">Expert Technical Writers</div>
          </div>
        </div>
        <Button variant="outline" size="sm">
          <Share2 className="w-4 h-4 mr-2" /> Share
        </Button>
      </div>

      <div 
        className="prose prose-invert prose-lg max-w-none prose-headings:font-bold prose-headings:tracking-tight prose-a:text-primary prose-blockquote:border-primary"
        dangerouslySetInnerHTML={{ __html: post.content }}
      />

      <div className="mt-20 p-12 glass rounded-3xl text-center">
        <h3 className="text-2xl font-bold mb-4">Ready to implement these strategies?</h3>
        <p className="text-muted-foreground mb-8">Our expert team can help you build the secure, high-performance platform your business deserves.</p>
        <Link to="/contact">
          <Button size="lg" className="px-10 rounded-full">Book a Free Consultation</Button>
        </Link>
      </div>
    </article>
  )
}

import { Link } from 'react-router-dom'
import type { SVGProps } from 'react'
import { Button } from '@/components/ui/Button'
import { motion, type Variants } from 'framer-motion'
import {
  Rocket,
  Shield,
  Search,
  ChevronRight,
  Zap,
  ArrowRight,
  Globe,
  Lock,
  BarChart3,
  Smartphone,
  Code2,
  Layout,
  Sparkles,
  Terminal,
  Activity,
} from 'lucide-react'

const container: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const item: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 100 } },
}

const services = [
  { title: 'AI Automation', desc: 'End-to-end workflow automation with intelligent agents.', icon: <Zap />, color: 'primary' },
  { title: 'Web Applications', desc: 'Secure, high-performance React & Node.js ecosystem.', icon: <Code2 />, color: 'primary' },
  { title: 'Cybersecurity', desc: 'Enterprise-grade audits and real-time threat detection.', icon: <Lock />, color: 'primary' },
  { title: 'SEO Mastery', desc: 'Dominating search results with data-driven architecture.', icon: <Search />, color: 'primary' },
  { title: 'Cloud Infrastructure', desc: 'Resilient AWS/Azure systems with 99.9% uptime.', icon: <Globe />, color: 'primary' },
  { title: 'Mobile Apps', desc: 'Native-feel experience across iOS and Android.', icon: <Smartphone />, color: 'primary' },
  { title: 'UI/UX Design', desc: 'Immersive, high-conversion digital interfaces.', icon: <Layout />, color: 'primary' },
  { title: 'Precision Data', desc: 'Actionable intelligence through advanced analytics.', icon: <BarChart3 />, color: 'primary' },
]

export default function HomePage() {
  return (
    <div className="flex w-full flex-col bg-transparent overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative flex min-h-screen items-center pt-28 md:pt-32">
        <div className="absolute top-0 left-1/2 h-full w-full max-w-7xl -translate-x-1/2 -z-10">
          <div className="absolute top-1/4 left-1/4 h-96 w-96 rounded-full bg-primary/20 blur-[120px] animate-pulse-slow" />
          <div className="absolute right-1/4 bottom-1/4 h-[500px] w-[500px] rounded-full bg-secondary/10 blur-[150px] delay-700 animate-pulse-slow" />
        </div>

        <div className="container relative z-10">
          <div className="mx-auto max-w-4xl text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="mb-10 inline-flex items-center gap-2 rounded-2xl border border-border/70 bg-card/80 px-4 py-2 backdrop-blur-md md:mb-12"
            >
              <Sparkles size={16} className="text-primary animate-pulse" />
              <span className="text-xs font-black tracking-[0.2em] uppercase text-foreground/80">Next-Gen Digital Foundry</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="mb-8 text-5xl leading-[0.9] font-black tracking-tighter uppercase sm:text-6xl md:mb-10 md:text-8xl lg:text-9xl"
            >
              Architecting <br />
              <span className="gradient-text italic">Digital Supremacy.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="mx-auto mb-12 max-w-2xl text-base leading-relaxed font-medium text-muted-foreground sm:text-lg md:mb-16 md:text-2xl"
            >
              We engineer mission-critical systems and elite digital products that redefine industry standards through AI-driven innovation.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex w-full flex-col items-center justify-center gap-4 sm:w-auto sm:flex-row sm:gap-6"
            >
              <Link to="/audit">
                <Button size="lg" className="h-14 w-[min(20rem,90vw)] rounded-2xl px-8 text-lg font-black shadow-[0_0_50px_-10px_rgba(59,130,246,0.5)] sm:h-16 sm:w-auto sm:px-12 sm:text-xl">
                  Launch Project
                  <ChevronRight className="ml-2 h-6 w-6" />
                </Button>
              </Link>
              <Link to="/portfolio">
                <Button variant="outline" size="lg" className="h-14 w-[min(20rem,90vw)] rounded-2xl border-border/80 px-8 text-lg font-black backdrop-blur-md hover:bg-primary/15 sm:h-16 sm:w-auto sm:px-12 sm:text-xl">
                  Explore Ecosystem
                </Button>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats/Proof Section */}
      <section className="border-y border-border/60 bg-card/55 py-20 backdrop-blur-sm md:py-24">
        <div className="container">
          <div className="grid grid-cols-2 gap-8 text-center md:gap-12 lg:grid-cols-4">
            {[
              { label: 'Uptime SLA', value: '99.9%', icon: <Activity /> },
              { label: 'Built In', value: 'Node.js', icon: <Terminal /> },
              { label: 'Global Edge', value: 'Active', icon: <Globe /> },
              { label: 'Identity Protection', value: 'AES-256', icon: <Lock /> },
            ].map((stat, i) => (
              <div key={i} className="flex flex-col items-center gap-3">
                <div className="mb-2 text-primary/60">{stat.icon}</div>
                <div className="text-3xl font-black tracking-tighter">{stat.value}</div>
                <div className="text-xs font-bold tracking-widest text-muted-foreground uppercase">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Grid Section */}
      <section className="container py-24 md:py-32 lg:py-40">
        <div className="mb-16 max-w-3xl md:mb-24 lg:mb-32">
          <span className="mb-6 block text-xs font-black tracking-[0.4em] text-primary uppercase">Capabilities</span>
          <h2 className="mb-6 text-4xl leading-none font-black uppercase sm:text-5xl md:mb-8 md:text-7xl">
            Precision Engineered <br /> <span className="text-primary italic">Solutions.</span>
          </h2>
          <p className="text-base leading-relaxed text-muted-foreground md:text-xl">
            From intelligence-led automation to hardened enterprise ecosystems - we build with extreme prejudice for quality.
          </p>
        </div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4"
        >
          {services.map((service, i) => (
            <motion.div key={i} variants={item}>
              <div className="glass-card group flex h-full min-h-[320px] flex-col items-start p-8">
                <div className="mb-8 rounded-2xl border border-primary/20 bg-primary/10 p-4 text-primary shadow-inner">
                  {service.icon}
                </div>
                <h3 className="mb-4 text-2xl font-black tracking-tighter uppercase">{service.title}</h3>
                <p className="mb-8 flex-1 text-sm leading-relaxed font-medium text-muted-foreground">{service.desc}</p>
                <div className="flex w-full justify-end">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full border border-border/70 text-muted-foreground/70 transition-colors group-hover:text-primary">
                    <ArrowRight size={14} />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Why Section */}
      <section className="relative overflow-hidden bg-background/50 py-24 md:py-32 lg:py-40">
        <div className="absolute top-0 right-0 h-[800px] w-[800px] translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/5 blur-[200px]" />

        <div className="container relative z-10 text-center">
          <span className="mb-6 block text-xs font-black tracking-[0.4em] text-accent underline-offset-8 uppercase">The Zyntrava Protocol</span>
          <h2 className="mb-14 text-4xl leading-[0.95] font-black uppercase sm:text-5xl md:mb-20 md:text-7xl lg:mb-24 lg:text-8xl">
            FORGED FOR <br /> <span className="text-primary italic">INTELLIGENT GROWTH.</span>
          </h2>

          <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-16">
            {[
              { title: 'HYPER-AUTOMATION', desc: 'AI orchestration that eliminates human bottleneck.', icon: <Zap /> },
              { title: 'HARDENED SECURITY', desc: 'Military-grade architecture for critical assets.', icon: <Shield /> },
              { title: 'FUTURE-PROOFING', desc: "Built today on tomorrow's technology curve.", icon: <Rocket /> },
              { title: 'ABSOLUTE DELIVERY', desc: 'No-failure deployment and lifecycle support.', icon: <CheckCircle2 /> },
            ].map((pillar, i) => (
              <div key={i} className="group flex flex-col items-center">
                <div className="mb-10 flex h-20 w-20 items-center justify-center rounded-[2.5rem] bg-card text-primary ring-1 ring-border/70 shadow-2xl transition-all duration-500 group-hover:bg-primary/10 group-hover:ring-primary/50">
                  {pillar.icon}
                </div>
                <h4 className="mb-4 text-xl font-black tracking-tighter uppercase">{pillar.title}</h4>
                <p className="max-w-[220px] text-sm leading-relaxed text-muted-foreground italic">{pillar.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="container py-24 md:py-32 lg:py-40">
        <div className="glass-card relative overflow-hidden bg-gradient-to-br from-primary/10 to-transparent p-8 sm:p-12 md:p-20 lg:p-32">
          <div className="absolute top-0 right-0 h-[600px] w-[600px] translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/20 blur-[150px]" />

          <div className="relative z-10 grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-20">
            <div className="text-left">
              <h2 className="mb-8 text-4xl leading-[0.9] font-black uppercase sm:text-5xl md:mb-10 md:text-7xl lg:text-8xl">
                DARE TO BUILD <br /> <span className="gradient-text italic">WHAT'S NEXT.</span>
              </h2>
              <p className="mb-10 max-w-lg text-base leading-relaxed font-medium text-muted-foreground md:mb-12 md:text-xl">
                Secure your competitive advantage. Partner with the agency that engineers the future, not just follows it.
              </p>
              <div className="flex items-center gap-4 text-xs font-black tracking-[0.5em] text-muted-foreground/75 uppercase">
                <span className="h-px w-16 bg-border/70" />
                Zyntrava Solutions
              </div>
            </div>

            <div className="flex flex-col items-center justify-center lg:items-end">
              <Link to="/audit">
                <Button size="lg" className="group h-16 rounded-[1.25rem] bg-primary px-8 text-xl font-black transition-all duration-500 hover:bg-primary-dark shadow-[0_20px_60px_-15px_rgba(59,130,246,0.6)] sm:h-20 sm:rounded-[1.5rem] sm:px-12 sm:text-2xl md:h-24 md:rounded-[2rem] md:px-16 md:text-3xl">
                  COMMENCE
                  <ArrowRight className="ml-4 h-10 w-10 transition-transform group-hover:translate-x-2" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

function CheckCircle2(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  )
}

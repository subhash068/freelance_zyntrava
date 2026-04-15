import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '@/store/useAuth'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { LogIn, UserPlus, Loader2, KeyRound, ArrowLeft, Rocket } from 'lucide-react'
import { motion } from 'framer-motion'

export default function LoginPage() {
  const [isLogin, setIsLogin] = useState(true)
  const [showOtpInput, setShowOtpInput] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [fullName, setFullName] = useState('')
  const [otp, setOtp] = useState('')
  const [loading, setLoading] = useState(false)
  const [resending, setResending] = useState(false)
  const [resendCountdown, setResendCountdown] = useState(0)
  const [resendMessage, setResendMessage] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  
  const navigate = useNavigate()
  const { user, profile } = useAuth()

  useEffect(() => {
    if (user && profile) {
      if (profile.role === 'admin') navigate('/admin/dashboard')
      else navigate('/client/dashboard')
    }
  }, [user, profile, navigate])

  useEffect(() => {
    let timer: any
    if (resendCountdown > 0) {
      timer = setInterval(() => {
        setResendCountdown((prev) => prev - 1)
      }, 1000)
    }
    return () => {
      if (timer) clearInterval(timer)
    }
  }, [resendCountdown])

  const getErrorMessage = (err: unknown) => {
    if (err instanceof Error) return err.message
    return 'Something went wrong. Please try again.'
  }

  const resetOtpState = () => {
    setShowOtpInput(false)
    setOtp('')
    setResendMessage(null)
    setResendCountdown(0)
  }

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    setResendMessage(null)

    try {
      if (isLogin) {
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        })
        if (error) throw error

        const {
          data: { user },
        } = await supabase.auth.getUser()

        if (!user?.email_confirmed_at) {
          await supabase.auth.resend({
            email,
            type: 'signup'
          })
          setShowOtpInput(true)
          setError('Verification required. Check your inbox.')
          setLoading(false)
          return
        }
      } else {
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: {
              full_name: fullName,
            },
          },
        })
        if (error) throw error

        setShowOtpInput(true)
        setResendMessage('Verification code sent to your email.')

        if (data.session) {
          await supabase.auth.signOut()
        }
      }
    } catch (err: unknown) {
      setError(getErrorMessage(err))
    } finally {
      setLoading(false)
    }
  }

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    try {
      const { error } = await supabase.auth.verifyOtp({
        email,
        token: otp.trim(),
        type: 'signup'
      })
      if (error) throw error
    } catch (err: unknown) {
      setError(getErrorMessage(err))
    } finally {
      setLoading(false)
    }
  }

  const handleResendOtp = async () => {
    if (resendCountdown > 0 || resending) return
    setResending(true)
    try {
      const { error } = await supabase.auth.resend({ email, type: 'signup' })
      if (error) throw error
      setResendMessage('Code resent!')
      setResendCountdown(60)
    } catch (err: unknown) {
      setError(getErrorMessage(err))
    } finally {
      setResending(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background Orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 blur-[120px] rounded-full animate-pulse-slow -z-10" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/10 blur-[120px] rounded-full animate-pulse-slow delay-700 -z-10" />

      <Link to="/" className="absolute top-8 left-8 flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors group">
         <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
         <span className="text-sm font-bold">Back to Base</span>
      </Link>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        <div className="flex flex-col items-center mb-10">
          <div className="w-16 h-16 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-6 shadow-2xl">
            <Rocket className="text-primary w-8 h-8" />
          </div>
          <h1 className="text-4xl font-black tracking-tighter uppercase mb-2">
             {showOtpInput ? 'Final Security' : (isLogin ? 'Welcome Back' : 'Join the Elite')}
          </h1>
          <p className="text-muted-foreground font-medium text-center">
             {showOtpInput 
               ? 'Enter the 6-digit access protocol sent to your email.' 
               : (isLogin ? 'Secure authentication initiated.' : 'Initialize your Zyntrava account.')
             }
          </p>
        </div>

        <div className="glass-card p-8 md:p-10">
          {showOtpInput ? (
            <form onSubmit={handleVerifyOtp} className="space-y-6">
              <div className="space-y-2">
                <label className="text-xs font-black uppercase tracking-widest text-primary px-1">Access Protocol (OTP)</label>
                <Input
                  className="h-14 text-center text-2xl tracking-[0.5em] font-black bg-white/5 border-white/10 rounded-xl"
                  placeholder="000000"
                  required
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                />
              </div>
              {error && (
                <div className="p-4 rounded-xl bg-destructive/10 border border-destructive/20 text-destructive text-xs font-bold text-center animate-shake">
                  {error}
                </div>
              )}
              <Button type="submit" className="w-full h-14 rounded-xl text-lg font-black uppercase shadow-xl shadow-primary/20" disabled={loading}>
                {loading ? <Loader2 className="w-5 h-5 animate-spin mr-2" /> : null}
                Verify & Enter
              </Button>
              <div className="flex flex-col gap-4 text-center">
                <button
                  type="button"
                  onClick={resetOtpState}
                  className="text-xs font-bold text-muted-foreground hover:text-white transition-colors"
                  disabled={loading}
                >
                  Terminate Process
                </button>
                <button
                  type="button"
                  onClick={handleResendOtp}
                  disabled={resendCountdown > 0 || resending}
                  className="text-xs font-black text-primary hover:underline disabled:text-muted-foreground transition-all uppercase tracking-widest"
                >
                  {resending ? 'Re-issuing...' : (resendCountdown > 0 ? `Wait ${resendCountdown}s` : 'Request New Code')}
                </button>
              </div>
            </form>
          ) : (
            <form onSubmit={handleAuth} className="space-y-6">
              {!isLogin && (
                <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-widest text-primary px-1">Full Name</label>
                  <Input
                    className="h-12 bg-white/3 border-white/10 rounded-xl"
                    placeholder="Commander Shepard"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                  />
                </div>
              )}
              <div className="space-y-2">
                <label className="text-xs font-black uppercase tracking-widest text-primary px-1">Email Address</label>
                <Input
                  className="h-12 bg-white/3 border-white/10 rounded-xl"
                  type="email"
                  placeholder="elite@zyntrava.com"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-black uppercase tracking-widest text-primary px-1">Security Key</label>
                <Input
                  className="h-12 bg-white/3 border-white/10 rounded-xl"
                  type="password"
                  placeholder="••••••••"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>

              {error && (
                <div className="p-4 rounded-xl bg-destructive/10 border border-destructive/20 text-destructive text-xs font-bold text-center">
                  {error}
                </div>
              )}

              <Button type="submit" className="w-full h-14 rounded-xl text-lg font-black uppercase shadow-xl shadow-primary/20 group" disabled={loading}>
                {loading ? <Loader2 className="w-5 h-5 animate-spin mr-2" /> : null}
                {isLogin ? 'Authenticate' : 'Initiate Access'}
                <ArrowLeft className="ml-2 w-5 h-5 rotate-180 group-hover:translate-x-1 transition-transform" />
              </Button>
              
              <div className="pt-6 text-center">
                <button
                  type="button"
                  onClick={() => setIsLogin(!isLogin)}
                  className="text-xs font-black uppercase tracking-[0.2em] text-muted-foreground hover:text-primary transition-colors"
                >
                  {isLogin ? "No access? Request Entry" : 'Existing User? Sign In'}
                </button>
              </div>
            </form>
          )}
        </div>
      </motion.div>
    </div>
  )
}

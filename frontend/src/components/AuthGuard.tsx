import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../store/useAuth'

interface AuthGuardProps {
  children: React.ReactNode
  requiredRole?: 'admin' | 'client'
}

export function AuthGuard({ children, requiredRole }: AuthGuardProps) {
  const { user, profile, loading } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    if (!loading) {
      if (!user) {
        navigate('/login')
      } else if (requiredRole && profile && profile.role !== requiredRole) {
        // Redirect to their respective dashboard if they try to access a role they don't have
        if (profile.role === 'admin') navigate('/admin/dashboard')
        else navigate('/client/dashboard')
      }
    }
  }, [user, profile, loading, navigate, requiredRole])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
      </div>
    )
  }

  if (!user || (requiredRole && profile?.role !== requiredRole)) {
    return null
  }

  return <>{children}</>
}

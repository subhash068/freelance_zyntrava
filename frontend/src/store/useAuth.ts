import { create } from 'zustand'
import { supabase } from '../lib/supabase'
import type { User } from '@supabase/supabase-js'

interface AuthState {
  user: User | null
  profile: any | null
  loading: boolean
  setUser: (user: User | null) => void
  setProfile: (profile: any | null) => void
  setLoading: (loading: boolean) => void
  refreshProfile: () => Promise<void>
  signOut: () => Promise<void>
}

export const useAuth = create<AuthState>((set, get) => ({
  user: null,
  profile: null,
  loading: true,
  setUser: (user) => set({ user }),
  setProfile: (profile) => set({ profile }),
  setLoading: (loading) => set({ loading }),
  
  refreshProfile: async () => {
    const user = get().user
    if (!user) return
    
    const { data: profile } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', user.id)
      .single()
    
    if (profile) set({ profile })
  },
  
  signOut: async () => {
    await supabase.auth.signOut()
    set({ user: null, profile: null })
  }
}))

// Auth listener
supabase.auth.onAuthStateChange(async (_event, session) => {
  const setUser = useAuth.getState().setUser
  const refreshProfile = useAuth.getState().refreshProfile
  const setLoading = useAuth.getState().setLoading
  
  if (session?.user) {
    setUser(session.user)
    await refreshProfile()
  } else {
    setUser(null)
    useAuth.getState().setProfile(null)
  }
  
  setLoading(false)
})

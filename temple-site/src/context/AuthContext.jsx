import { createContext, useContext, useState, useEffect } from 'react'
import { supabase, isSupabaseConfigured } from '../services/supabase'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!isSupabaseConfigured()) {
      // Demo mode: check localStorage for demo admin
      const demoAdmin = localStorage.getItem('demo_admin')
      if (demoAdmin) {
        setUser(JSON.parse(demoAdmin))
      }
      setLoading(false)
      return
    }

    // Get initial session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null)
      setLoading(false)
    })

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null)
    })

    return () => subscription.unsubscribe()
  }, [])

  const login = async (email, password) => {
    if (!isSupabaseConfigured()) {
      // Demo mode login
      if (email === 'vembumariamman@gmail.com' && password === 'Vmamman@123') {
        const demoUser = { id: 'demo', email: 'vembumariamman@gmail.com', role: 'admin' }
        localStorage.setItem('demo_admin', JSON.stringify(demoUser))
        setUser(demoUser)
        return { data: { user: demoUser }, error: null }
      }
      return { data: null, error: { message: 'Invalid credentials. Use vembumariamman@gmail.com / Vmamman@123' } }
    }

    const { data, error } = await supabase.auth.signInWithPassword({ email, password })
    return { data, error }
  }

  const logout = async () => {
    if (!isSupabaseConfigured()) {
      localStorage.removeItem('demo_admin')
      setUser(null)
      return
    }
    await supabase.auth.signOut()
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth must be used within AuthProvider')
  return context
}

import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { GiTempleDoor } from 'react-icons/gi'
import { FaLock, FaSpinner } from 'react-icons/fa'
import { useAuth } from '../../context/AuthContext'
import toast from 'react-hot-toast'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const { login, isAuthenticated } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/admin')
    }
  }, [isAuthenticated, navigate])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      const { error } = await login(email, password)
      if (error) { toast.error(error.message); return }
      toast.success('Welcome, Admin!')
      navigate('/admin')
    } catch (err) {
      toast.error('Login failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-sacred flex items-center justify-center p-4">
      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-md">
        <div className="temple-card p-8 diya-glow">
          <div className="text-center mb-8">
            <div className="w-16 h-16 rounded-full bg-maroon-gradient mx-auto mb-4 flex items-center justify-center text-white text-3xl">
              <GiTempleDoor />
            </div>
            <h1 className="text-xl font-bold text-maroon">Admin Login</h1>
            <p className="text-warm-gray text-sm mt-1">Temple Management Portal</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="temple-label">Email</label>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="temple-input" placeholder="vembumariamman@gmail.com" required />
            </div>
            <div>
              <label className="temple-label">Password</label>
              <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="temple-input" placeholder="••••••••" required />
            </div>
            <button type="submit" disabled={loading} className="btn-maroon w-full justify-center flex items-center gap-2">
              {loading ? <><FaSpinner className="animate-spin" /> Signing in...</> : <><FaLock /> Sign In</>}
            </button>
          </form>

          <div className="mt-6 p-3 bg-cream rounded-lg text-xs text-warm-gray text-center">
            <p className="font-semibold mb-1">Admin Credentials:</p>
            <p>Email: vembumariamman@gmail.com</p>
            <p>Password: Vmamman@123</p>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

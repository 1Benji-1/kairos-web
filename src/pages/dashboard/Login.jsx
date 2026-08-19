import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../../lib/supabase'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  async function handleLogin(e) {
    e.preventDefault()
    setLoading(true)
    setError(null)

    const { error } = await supabase.auth.signInWithPassword({ email, password })

    if (error) {
      setError(error.message)
    } else {
      navigate('/dashboard')
    }
    setLoading(false)
  }

  return (
    <main className="min-h-screen bg-surface-container-low flex items-center justify-center p-6">
      <div className="bg-white p-10 md:p-14 rounded-[32px] shadow-[0_20px_60px_rgba(0,0,0,0.05)] max-w-md w-full border border-outline-variant/20">
        <div className="text-center mb-10">
          <span className="font-headline-md text-2xl tracking-[0.2em] text-tertiary">KAIROS</span>
          <span className="block font-label-sm text-xs tracking-widest text-secondary uppercase mt-2">Panel Administrativo</span>
        </div>

        {error && <p className="text-error text-sm mb-6 text-center bg-error/10 py-3 rounded-lg">{error}</p>}

        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block text-xs font-label-sm text-outline tracking-widest uppercase mb-2">Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border-0 border-b border-outline-variant/50 bg-transparent py-3 px-0 focus:border-secondary focus:ring-0 outline-none transition-colors"
              placeholder="admin@kairos.com"
            />
          </div>
          <div>
            <label className="block text-xs font-label-sm text-outline tracking-widest uppercase mb-2">Contraseña</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border-0 border-b border-outline-variant/50 bg-transparent py-3 px-0 focus:border-secondary focus:ring-0 outline-none transition-colors"
              placeholder="••••••••"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-tertiary text-white py-4 rounded-xl font-label-sm text-xs tracking-widest uppercase hover:bg-tertiary/90 transition-all duration-300 disabled:opacity-50 mt-4 shadow-md"
          >
            {loading ? 'Verificando...' : 'Acceder al Panel'}
          </button>
        </form>
      </div>
    </main>
  )
}

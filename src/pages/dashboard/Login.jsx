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
    <main className="flex-grow pt-32 pb-24 px-margin-mobile flex items-center justify-center">
      <div className="bg-primary-container p-8 rounded-xl max-w-md w-full champagne-glow">
        <h1 className="font-headline-md text-tertiary mb-6 text-center">Acceso KAIROS</h1>

        {error && <p className="text-error text-sm mb-4 text-center">{error}</p>}

        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block text-sm font-label-sm text-outline-variant mb-2">Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border-b border-outline-variant bg-transparent py-2 focus:border-secondary focus:ring-0 outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-label-sm text-outline-variant mb-2">Contraseña</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border-b border-outline-variant bg-transparent py-2 focus:border-secondary focus:ring-0 outline-none"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-tertiary text-on-tertiary py-3 rounded font-label-sm tracking-widest hover:bg-tertiary/90 transition-colors disabled:opacity-50"
          >
            {loading ? 'Ingresando...' : 'Entrar al Dashboard'}
          </button>
        </form>
      </div>
    </main>
  )
}

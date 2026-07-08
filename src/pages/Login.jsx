import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Eye, EyeOff, ArrowLeft } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPw, setShowPw] = useState(false)
  const [err, setErr] = useState('')
  const [loading, setLoading] = useState(false)
  const nav = useNavigate()
  const { login } = useAuth()

  const handle = async (e) => {
    e.preventDefault()
    setErr('')
    setLoading(true)
    try {
      await login(email, password)
      nav('/')
    } catch (e) {
      setErr(e.message || 'Login failed. Please check your details.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="grid min-h-screen place-items-center bg-gold-soft px-6 py-12">
      <div className="w-full max-w-md">
        <Link to="/" className="mb-6 inline-flex items-center gap-1.5 text-sm text-neutral-500 hover:text-ink">
          <ArrowLeft size={15} /> Back to Home
        </Link>

        <form onSubmit={handle} className="rounded-lux border border-[#e7e2d8] bg-white p-8 shadow-lux sm:p-9">
          <p className="eyebrow mb-2">Welcome Back</p>
          <h2 className="mb-6 text-3xl font-display">Login to ORIA</h2>

          {err && <div className="mb-4 rounded-xl bg-red-50 px-3 py-2 text-sm text-red-700">{err}</div>}

          <label className="mb-1 block text-xs font-medium uppercase tracking-wide text-neutral-500">Email</label>
          <input
            className="mb-4 w-full rounded-xl border border-[#e7e2d8] px-4 py-3 outline-none focus:border-gold"
            placeholder="you@example.com" type="email" value={email}
            onChange={e => setEmail(e.target.value)} required
          />

          <label className="mb-1 block text-xs font-medium uppercase tracking-wide text-neutral-500">Password</label>
          <div className="relative mb-2">
            <input
              className="w-full rounded-xl border border-[#e7e2d8] px-4 py-3 pr-11 outline-none focus:border-gold"
              placeholder="••••••••" type={showPw ? 'text' : 'password'} value={password}
              onChange={e => setPassword(e.target.value)} required
            />
            <button type="button" onClick={() => setShowPw(!showPw)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-ink">
              {showPw ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>

          <button disabled={loading} className="btn btn-primary mt-4 w-full justify-center disabled:opacity-60">
            {loading ? 'Logging in…' : 'Login'}
          </button>

          <p className="mt-4 text-sm text-neutral-500">
            No account? <Link to="/register" className="font-medium text-gold-dark hover:underline">Create one</Link>
          </p>
        </form>
      </div>
    </div>
  )
}

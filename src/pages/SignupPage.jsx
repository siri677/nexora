import { Building2, Eye, EyeOff, Loader2, Lock, Mail, User } from 'lucide-react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AuthLayout } from '../components/AuthLayout'
import { StatusNotice } from '../components/StatusNotice'
import { useAuth } from '../context/authContext'

/**
 * SignupPage creates a new user account via Supabase Auth.
 */
export function SignupPage() {
  const [form, setForm] = useState({
    fullName: '',
    company: '',
    email: '',
    password: '',
  })
  const [showPassword, setShowPassword] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')
  const [confirmationMessage, setConfirmationMessage] = useState('')

  const { signUp } = useAuth()
  const navigate = useNavigate()

  function handleChange(event) {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setErrorMessage('')
    setConfirmationMessage('')

    if (form.password.length < 8) {
      setErrorMessage('Password must be at least 8 characters long.')
      return
    }

    setSubmitting(true)
    try {
      const { data, error } = await signUp({
        email: form.email,
        password: form.password,
        fullName: form.fullName,
        company: form.company,
      })

      if (error) {
        setErrorMessage(error.message || 'Unable to create your account. Please try again.')
        return
      }

      setForm((prev) => ({ ...prev, password: '' }))

      if (data.session) {
        navigate('/dashboard', { replace: true })
        return
      }

      setConfirmationMessage(
        'Check your email inbox for a verification link to confirm your account before signing in.',
      )
    } catch {
      setErrorMessage('An unexpected error occurred during registration. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <AuthLayout
      title="Create your workspace"
      subtitle="Start managing customers and operations with Nexora."
      footerText="Already have an account?"
      footerLinkText="Log in"
      footerLinkTo="/login"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {errorMessage && (
          <StatusNotice variant="error" title="Registration failed" description={errorMessage} />
        )}

        {confirmationMessage && (
          <StatusNotice
            variant="success"
            title="Account created"
            description={confirmationMessage}
          />
        )}

        <div>
          <label htmlFor="signup-name" className="mb-1.5 block text-xs font-medium text-slate-300">
            Full Name
          </label>
          <div className="relative">
            <User className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-500" />
            <input
              id="signup-name"
              name="fullName"
              type="text"
              required
              disabled={submitting}
              autoComplete="name"
              value={form.fullName}
              onChange={handleChange}
              placeholder="Jordan Taylor"
              className="w-full rounded-xl border border-slate-700/80 bg-navy-950 py-2.5 pr-4 pl-10 text-sm text-white placeholder-slate-500 outline-none transition-colors focus:border-purple-500 focus:ring-1 focus:ring-purple-500 disabled:opacity-60"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="signup-company"
            className="mb-1.5 block text-xs font-medium text-slate-300"
          >
            Company / Workspace
          </label>
          <div className="relative">
            <Building2 className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-500" />
            <input
              id="signup-company"
              name="company"
              type="text"
              disabled={submitting}
              value={form.company}
              onChange={handleChange}
              placeholder="Nexora Studio"
              className="w-full rounded-xl border border-slate-700/80 bg-navy-950 py-2.5 pr-4 pl-10 text-sm text-white placeholder-slate-500 outline-none transition-colors focus:border-purple-500 focus:ring-1 focus:ring-purple-500 disabled:opacity-60"
            />
          </div>
        </div>

        <div>
          <label htmlFor="signup-email" className="mb-1.5 block text-xs font-medium text-slate-300">
            Work Email
          </label>
          <div className="relative">
            <Mail className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-500" />
            <input
              id="signup-email"
              name="email"
              type="email"
              required
              disabled={submitting}
              autoComplete="email"
              value={form.email}
              onChange={handleChange}
              placeholder="jordan@company.com"
              className="w-full rounded-xl border border-slate-700/80 bg-navy-950 py-2.5 pr-4 pl-10 text-sm text-white placeholder-slate-500 outline-none transition-colors focus:border-purple-500 focus:ring-1 focus:ring-purple-500 disabled:opacity-60"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="signup-password"
            className="mb-1.5 block text-xs font-medium text-slate-300"
          >
            Password
          </label>
          <div className="relative">
            <Lock className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-500" />
            <input
              id="signup-password"
              name="password"
              type={showPassword ? 'text' : 'password'}
              required
              minLength={8}
              disabled={submitting}
              autoComplete="new-password"
              value={form.password}
              onChange={handleChange}
              placeholder="Minimum 8 characters"
              className="w-full rounded-xl border border-slate-700/80 bg-navy-950 py-2.5 pr-10 pl-10 text-sm text-white placeholder-slate-500 outline-none transition-colors focus:border-purple-500 focus:ring-1 focus:ring-purple-500 disabled:opacity-60"
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              disabled={submitting}
              className="absolute top-1/2 right-3 -translate-y-1/2 text-slate-500 transition-colors hover:text-slate-300 disabled:opacity-60"
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-purple-600 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-purple-600/25 transition-colors hover:bg-purple-500 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
          {submitting ? 'Creating account...' : 'Create Account'}
        </button>
      </form>
    </AuthLayout>
  )
}

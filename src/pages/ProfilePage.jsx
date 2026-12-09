import { Building2, Loader2, Mail, Shield, User } from 'lucide-react'
import { useState } from 'react'
import { StatusNotice } from '../components/StatusNotice'
import { useAuth } from '../context/authContext'

function formatTimestamp(isoString) {
  if (!isoString) return '—'
  const date = new Date(isoString)
  if (Number.isNaN(date.getTime())) return '—'
  return date.toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
}

/**
 * ProfilePage displays and updates the authenticated user's Supabase profile metadata.
 */
export function ProfilePage() {
  const { user, updateUserProfile } = useAuth()
  const [draft, setDraft] = useState(null)
  const [saving, setSaving] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')
  const [successMessage, setSuccessMessage] = useState('')

  const form = {
    fullName: draft?.fullName ?? user?.user_metadata?.full_name ?? '',
    role: draft?.role ?? user?.user_metadata?.role ?? '',
    company: draft?.company ?? user?.user_metadata?.company ?? '',
  }

  function handleChange(event) {
    const { name, value } = event.target
    setDraft((prev) => ({
      fullName: prev?.fullName ?? user?.user_metadata?.full_name ?? '',
      role: prev?.role ?? user?.user_metadata?.role ?? '',
      company: prev?.company ?? user?.user_metadata?.company ?? '',
      [name]: value,
    }))
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setErrorMessage('')
    setSuccessMessage('')
    setSaving(true)

    try {
      const { error } = await updateUserProfile({
        fullName: form.fullName,
        role: form.role,
        company: form.company,
      })

      if (error) {
        setErrorMessage(error.message || 'Unable to update your profile. Please try again.')
        return
      }

      setDraft(null)
      setSuccessMessage('Your profile details have been updated.')
    } catch {
      setErrorMessage('An unexpected error occurred while saving your profile.')
    } finally {
      setSaving(false)
    }
  }

  const displayName = user?.user_metadata?.full_name || user?.email?.split('@')[0] || 'Member'
  const email = user?.email ?? ''

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <h2 className="text-lg font-semibold text-white">Account Profile</h2>
        <p className="text-sm text-slate-400">
          Manage your personal workspace details and review session security status.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="space-y-6 rounded-2xl border border-slate-800/80 bg-navy-900/90 p-6"
      >
        <div className="flex flex-col gap-4 border-b border-slate-800/80 pb-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-purple-500/15 text-purple-300 ring-1 ring-purple-500/30">
              <User className="h-6 w-6" />
            </div>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-white">{displayName}</p>
              <p className="truncate text-xs text-slate-400">{email}</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-4 text-xs text-slate-400">
            <div>
              <span className="block text-[11px] text-slate-500">Joined</span>
              <span className="font-medium text-slate-300">
                {formatTimestamp(user?.created_at)}
              </span>
            </div>
            <div>
              <span className="block text-[11px] text-slate-500">Last sign-in</span>
              <span className="font-medium text-slate-300">
                {formatTimestamp(user?.last_sign_in_at)}
              </span>
            </div>
          </div>
        </div>

        {errorMessage && (
          <StatusNotice variant="error" title="Update failed" description={errorMessage} />
        )}

        {successMessage && (
          <StatusNotice variant="success" title="Profile saved" description={successMessage} />
        )}

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="profile-name" className="mb-1.5 block text-xs font-medium text-slate-300">
              Full Name
            </label>
            <div className="relative">
              <User className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-500" />
              <input
                id="profile-name"
                name="fullName"
                type="text"
                disabled={saving}
                value={form.fullName}
                onChange={handleChange}
                placeholder="Jordan Taylor"
                className="w-full rounded-xl border border-slate-700/80 bg-navy-950 py-2.5 pr-4 pl-10 text-sm text-white placeholder-slate-500 outline-none transition-colors focus:border-purple-500 focus:ring-1 focus:ring-purple-500 disabled:opacity-60"
              />
            </div>
          </div>

          <div>
            <label htmlFor="profile-email" className="mb-1.5 block text-xs font-medium text-slate-300">
              Email Address
            </label>
            <div className="relative">
              <Mail className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-500" />
              <input
                id="profile-email"
                name="email"
                type="email"
                readOnly
                disabled
                value={email}
                className="w-full cursor-not-allowed rounded-xl border border-slate-800 bg-navy-950/60 py-2.5 pr-4 pl-10 text-sm text-slate-400 outline-none"
              />
            </div>
          </div>

          <div>
            <label htmlFor="profile-role" className="mb-1.5 block text-xs font-medium text-slate-300">
              Role / Title
            </label>
            <div className="relative">
              <Shield className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-500" />
              <input
                id="profile-role"
                name="role"
                type="text"
                disabled={saving}
                value={form.role}
                onChange={handleChange}
                placeholder="Operations Lead"
                className="w-full rounded-xl border border-slate-700/80 bg-navy-950 py-2.5 pr-4 pl-10 text-sm text-white placeholder-slate-500 outline-none transition-colors focus:border-purple-500 focus:ring-1 focus:ring-purple-500 disabled:opacity-60"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="profile-company"
              className="mb-1.5 block text-xs font-medium text-slate-300"
            >
              Company
            </label>
            <div className="relative">
              <Building2 className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-500" />
              <input
                id="profile-company"
                name="company"
                type="text"
                disabled={saving}
                value={form.company}
                onChange={handleChange}
                placeholder="Nexora Studio"
                className="w-full rounded-xl border border-slate-700/80 bg-navy-950 py-2.5 pr-4 pl-10 text-sm text-white placeholder-slate-500 outline-none transition-colors focus:border-purple-500 focus:ring-1 focus:ring-purple-500 disabled:opacity-60"
              />
            </div>
          </div>
        </div>

        <div className="flex justify-end border-t border-slate-800/80 pt-4">
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 rounded-xl bg-purple-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-purple-600/25 transition-colors hover:bg-purple-500 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {saving && <Loader2 className="h-4 w-4 animate-spin" />}
            {saving ? 'Saving...' : 'Save Profile'}
          </button>
        </div>
      </form>
    </div>
  )
}

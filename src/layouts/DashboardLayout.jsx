import {
  LayoutDashboard,
  Loader2,
  LogOut,
  Menu,
  ShieldCheck,
  UserCircle,
  Users,
  X,
} from 'lucide-react'
import { useState } from 'react'
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { BrandLogo } from '../components/BrandLogo'
import { useAuth } from '../context/authContext'

const NAV_ITEMS = [
  { label: 'Overview', to: '/dashboard', icon: LayoutDashboard, end: true },
  { label: 'Customers', to: '/dashboard/customers', icon: Users, end: false },
  { label: 'Profile', to: '/dashboard/profile', icon: UserCircle, end: false },
]

const PAGE_TITLES = {
  '/dashboard': 'Dashboard Overview',
  '/dashboard/customers': 'Customer Management',
  '/dashboard/profile': 'User Profile',
}

function getInitials(displayName, email) {
  const source = (displayName || email || 'U').trim()
  const parts = source.split(/\s+/)
  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[1][0]}`.toUpperCase()
  }
  return source.slice(0, 2).toUpperCase()
}

/**
 * DashboardLayout provides the responsive sidebar navigation shell for Nexora.
 */
export function DashboardLayout() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [loggingOut, setLoggingOut] = useState(false)
  const [logoutError, setLogoutError] = useState('')
  const location = useLocation()
  const navigate = useNavigate()
  const { user, signOut } = useAuth()

  const pageTitle = PAGE_TITLES[location.pathname] ?? 'Workspace'
  const displayName = user?.user_metadata?.full_name || user?.email?.split('@')[0] || 'Member'
  const userEmail = user?.email ?? ''
  const initials = getInitials(user?.user_metadata?.full_name, userEmail)

  async function handleLogoutClick() {
    setLogoutError('')
    setLoggingOut(true)
    try {
      const { error } = await signOut()
      if (error) {
        setLogoutError(error.message || 'Unable to sign out. Please try again.')
        return
      }
      navigate('/login', { replace: true })
    } catch {
      setLogoutError('An unexpected error occurred while signing out.')
    } finally {
      setLoggingOut(false)
    }
  }

  return (
    <div className="min-h-screen bg-navy-950 text-slate-100">
      {/* Mobile sidebar backdrop */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/65 backdrop-blur-xs lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-slate-800/80 bg-navy-900 transition-transform duration-200 ease-out lg:translate-x-0 ${
          mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex h-16 items-center justify-between border-b border-slate-800/80 px-5">
          <BrandLogo to="/" size="sm" />
          <button
            type="button"
            onClick={() => setMobileMenuOpen(false)}
            className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-navy-800 hover:text-white lg:hidden"
            aria-label="Close navigation menu"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex flex-1 flex-col justify-between overflow-y-auto p-4">
          <nav className="space-y-1.5" aria-label="Dashboard Navigation">
            <p className="px-3 pb-1 text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
              Workspace
            </p>
            {NAV_ITEMS.map(({ label, to, icon: Icon, end }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all ${
                    isActive
                      ? 'bg-purple-600/15 text-purple-300 ring-1 ring-purple-500/30'
                      : 'text-slate-400 hover:bg-navy-800/80 hover:text-slate-100'
                  }`
                }
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span>{label}</span>
              </NavLink>
            ))}
          </nav>

          <div className="space-y-3 border-t border-slate-800/80 pt-4">
            <Link
              to="/dashboard/profile"
              onClick={() => setMobileMenuOpen(false)}
              className="block rounded-xl border border-slate-800 bg-navy-950/70 p-3 transition-colors hover:border-slate-700"
            >
              <div className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-purple-500/15 text-xs font-semibold text-purple-300 ring-1 ring-purple-500/30">
                  {initials}
                </div>
                <div className="min-w-0">
                  <p className="truncate text-xs font-medium text-slate-200">{displayName}</p>
                  <p className="truncate text-[11px] text-slate-500">{userEmail}</p>
                </div>
              </div>
            </Link>

            {logoutError && (
              <div
                role="alert"
                className="rounded-xl border border-red-500/30 bg-red-500/10 p-2.5 text-[11px] leading-relaxed text-red-200"
              >
                {logoutError}
              </div>
            )}

            <button
              type="button"
              onClick={handleLogoutClick}
              disabled={loggingOut}
              className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-400 transition-colors hover:bg-red-500/10 hover:text-red-300 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loggingOut ? (
                <Loader2 className="h-4 w-4 shrink-0 animate-spin" />
              ) : (
                <LogOut className="h-4 w-4 shrink-0" />
              )}
              <span>{loggingOut ? 'Logging out...' : 'Log out'}</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex min-h-screen flex-col lg:pl-64">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-slate-800/80 bg-navy-950/85 px-4 backdrop-blur-md sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="rounded-lg border border-slate-800 bg-navy-900 p-2 text-slate-300 transition-colors hover:bg-navy-800 hover:text-white lg:hidden"
              aria-label="Open navigation menu"
            >
              <Menu className="h-5 w-5" />
            </button>
            <h1 className="text-base font-semibold tracking-tight text-white sm:text-lg">
              {pageTitle}
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden items-center gap-1.5 rounded-full border border-purple-500/25 bg-purple-500/10 px-3 py-1 text-xs font-medium text-purple-300 sm:inline-flex">
              <ShieldCheck className="h-3.5 w-3.5" />
              Session Active
            </span>
            <Link
              to="/dashboard/profile"
              className="rounded-lg border border-slate-800 bg-navy-900 px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:border-slate-700 hover:text-white"
            >
              Profile
            </Link>
          </div>
        </header>

        <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6 lg:px-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

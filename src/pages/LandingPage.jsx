import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Database,
  Lock,
  Sparkles,
  Users,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { BrandLogo } from '../components/BrandLogo'
import { useAuth } from '../context/authContext'

const FEATURES = [
  {
    icon: Users,
    title: 'Customer Directory',
    description:
      'Organize client profiles, company details, contact info, and lifecycle statuses in one searchable workspace.',
  },
  {
    icon: Database,
    title: 'PostgreSQL CRUD',
    description:
      'Create, read, update, and archive customer records cleanly with structured validation and instant filtering.',
  },
  {
    icon: Lock,
    title: 'Protected Workspace',
    description:
      'Built for row-level security and session-based authentication so every business workspace stays isolated.',
  },
  {
    icon: BarChart3,
    title: 'Operational Clarity',
    description:
      'Track account growth, active relationships, and recent updates from a focused, minimal sidebar dashboard.',
  },
]

const HIGHLIGHTS = [
  'Responsive dark navy & purple SaaS interface',
  'Dedicated login, signup, profile, and customer CRUD views',
  'Structured for Supabase Auth & PostgreSQL integration',
]

/**
 * LandingPage introduces Nexora and routes users to authentication or the UI dashboard preview.
 */
export function LandingPage() {
  const { user } = useAuth()

  return (
    <div className="min-h-screen bg-navy-950 text-slate-100">
      {/* Top Navigation */}
      <header className="sticky top-0 z-30 border-b border-slate-800/70 bg-navy-950/80 backdrop-blur-lg">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <BrandLogo />

          <nav className="hidden items-center gap-8 text-sm font-medium text-slate-400 md:flex">
            <a href="#features" className="transition-colors hover:text-white">
              Features
            </a>
            <a href="#preview" className="transition-colors hover:text-white">
              Workspace
            </a>
            <Link to="/dashboard" className="transition-colors hover:text-white">
              Dashboard
            </Link>
          </nav>

          <div className="flex items-center gap-3">
            {user ? (
              <Link
                to="/dashboard"
                className="inline-flex items-center gap-1.5 rounded-xl bg-purple-600 px-4 py-2 text-sm font-medium text-white shadow-lg shadow-purple-600/25 transition-colors hover:bg-purple-500"
              >
                Go to Dashboard
                <ArrowRight className="h-4 w-4" />
              </Link>
            ) : (
              <>
                <Link
                  to="/login"
                  className="rounded-xl px-3.5 py-2 text-sm font-medium text-slate-300 transition-colors hover:text-white"
                >
                  Log in
                </Link>
                <Link
                  to="/signup"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-purple-600 px-4 py-2 text-sm font-medium text-white shadow-lg shadow-purple-600/25 transition-colors hover:bg-purple-500"
                >
                  Get Started
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </>
            )}
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-16 pb-20 sm:pt-24 sm:pb-28">
        <div className="pointer-events-none absolute top-0 left-1/2 h-[28rem] w-[42rem] -translate-x-1/2 rounded-full bg-purple-600/20 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-purple-500/30 bg-purple-500/10 px-3.5 py-1.5 text-xs font-medium text-purple-300">
            <Sparkles className="h-3.5 w-3.5" />
            Nexora Business Operations — Portfolio Demo
          </div>

          <h1 className="mx-auto max-w-3xl text-4xl font-bold tracking-tight text-white sm:text-6xl">
            Manage customers and operations with{' '}
            <span className="bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent">
              calm precision
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg">
            Nexora is a modern, minimal SaaS workspace for managing customer records, tracking
            account status, and keeping business workflows organized without clutter.
          </p>

          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
            <Link
              to="/signup"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-purple-600 px-6 py-3 text-sm font-semibold text-white shadow-xl shadow-purple-600/25 transition-all hover:bg-purple-500 sm:w-auto"
            >
              Create Account
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/dashboard"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-700/80 bg-navy-900 px-6 py-3 text-sm font-semibold text-slate-200 transition-colors hover:border-purple-500/50 hover:bg-navy-800 sm:w-auto"
            >
              Preview Dashboard UI
            </Link>
          </div>

          <ul className="mx-auto mt-10 flex max-w-3xl flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-slate-400 sm:text-sm">
            {HIGHLIGHTS.map((item) => (
              <li key={item} className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-purple-400" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Workspace Preview Card */}
      <section id="preview" className="pb-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-2xl border border-slate-800/80 bg-navy-900/90 shadow-2xl shadow-black/50">
            <div className="flex items-center justify-between border-b border-slate-800/80 bg-navy-950/60 px-4 py-3">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
                <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
                <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
              </div>
              <span className="text-xs text-slate-500">app.nexora.demo / dashboard</span>
              <span className="text-[11px] font-medium text-purple-400">UI Scaffold</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4">
              <div className="border-b border-slate-800/70 bg-navy-950/40 p-5 md:border-r md:border-b-0">
                <p className="mb-3 text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
                  Navigation
                </p>
                <div className="space-y-2 text-sm">
                  <div className="rounded-lg bg-purple-600/15 px-3 py-2 font-medium text-purple-300 ring-1 ring-purple-500/30">
                    Overview
                  </div>
                  <div className="rounded-lg px-3 py-2 text-slate-400">Customers</div>
                  <div className="rounded-lg px-3 py-2 text-slate-400">Profile</div>
                </div>
              </div>

              <div className="space-y-5 p-6 md:col-span-3">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  {['Total Customers', 'Active Accounts', 'Lead Pipeline'].map((metric) => (
                    <div
                      key={metric}
                      className="rounded-xl border border-slate-800/80 bg-navy-950/60 p-4"
                    >
                      <p className="text-xs text-slate-400">{metric}</p>
                      <p className="mt-2 text-xl font-semibold text-white">—</p>
                      <p className="mt-1 text-[11px] text-slate-500">Awaiting PostgreSQL</p>
                    </div>
                  ))}
                </div>
                <div className="rounded-xl border border-dashed border-slate-800 bg-navy-950/40 p-6 text-center">
                  <p className="text-sm font-medium text-slate-300">
                    Customer Directory & CRUD Ready
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    Open the dashboard layout to inspect responsive views and modals.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="border-t border-slate-800/70 bg-navy-900/40 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Everything you need for clean customer management
            </h2>
            <p className="mt-3 text-sm text-slate-400 sm:text-base">
              Designed with a focused dark navy and purple aesthetic and structured for full-stack
              connection.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURES.map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className="rounded-2xl border border-slate-800/80 bg-navy-900/80 p-6 transition-colors hover:border-purple-500/40"
              >
                <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-purple-500/15 text-purple-400 ring-1 ring-purple-500/25">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-base font-semibold text-white">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800/70 py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 text-xs text-slate-500 sm:flex-row sm:px-6 lg:px-8">
          <BrandLogo size="sm" />
          <p>Nexora — Portfolio &amp; Demo Business Management Application.</p>
        </div>
      </footer>
    </div>
  )
}

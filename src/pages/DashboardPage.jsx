import { ArrowUpRight, Database, Loader2, ShieldCheck, UserCheck, Users } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { CustomerStatusBadge } from '../components/CustomerStatusBadge'
import { StatusNotice } from '../components/StatusNotice'
import { useAuth } from '../context/authContext'
import { fetchCustomers } from '../services/customers'

/**
 * DashboardPage renders the main SaaS overview with live customer metrics from Supabase.
 */
export function DashboardPage() {
  const { user } = useAuth()
  const [customers, setCustomers] = useState([])
  const [loading, setLoading] = useState(true)
  const [errorMessage, setErrorMessage] = useState('')

  useEffect(() => {
    let isMounted = true

    async function loadSummary() {
      try {
        const data = await fetchCustomers()
        if (isMounted) {
          setCustomers(data)
          setErrorMessage('')
        }
      } catch (error) {
        if (isMounted) {
          setErrorMessage(error?.message || 'Unable to load workspace summary.')
        }
      } finally {
        if (isMounted) {
          setLoading(false)
        }
      }
    }

    loadSummary()

    return () => {
      isMounted = false
    }
  }, [])

  const displayName = user?.user_metadata?.full_name || user?.email || 'Member'
  const activeCount = customers.filter((c) => c.status === 'Active').length
  const leadCount = customers.filter((c) => c.status === 'Lead').length
  const recentCustomers = customers.slice(0, 5)

  const kpiCards = [
    {
      label: 'Total Customers',
      value: loading ? '—' : String(customers.length),
      hint: 'Stored in PostgreSQL',
      icon: Users,
    },
    {
      label: 'Active Accounts',
      value: loading ? '—' : String(activeCount),
      hint: 'Status = Active',
      icon: UserCheck,
    },
    {
      label: 'New Leads',
      value: loading ? '—' : String(leadCount),
      hint: 'Status = Lead',
      icon: ArrowUpRight,
    },
    {
      label: 'Auth Protection',
      value: 'Active',
      hint: 'Supabase session verified',
      icon: ShieldCheck,
    },
  ]

  return (
    <div className="space-y-6">
      <StatusNotice
        title={`Signed in as ${displayName}`}
        description="Your workspace is connected to Supabase Authentication and PostgreSQL with Row Level Security."
      />

      {errorMessage && (
        <StatusNotice variant="error" title="Summary unavailable" description={errorMessage} />
      )}

      {/* KPI Summary Grid */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {kpiCards.map(({ label, value, hint, icon: Icon }) => (
          <div
            key={label}
            className="rounded-2xl border border-slate-800/80 bg-navy-900/90 p-5 transition-colors hover:border-slate-700"
          >
            <div className="flex items-center justify-between">
              <p className="text-xs font-medium text-slate-400">{label}</p>
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-purple-500/10 text-purple-400 ring-1 ring-purple-500/20">
                <Icon className="h-4 w-4" />
              </span>
            </div>
            <p className="mt-3 text-2xl font-semibold tracking-tight text-white">{value}</p>
            <p className="mt-1 text-xs text-slate-500">{hint}</p>
          </div>
        ))}
      </section>

      {/* Recent Customers & Workspace Status */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="rounded-2xl border border-slate-800/80 bg-navy-900/90 p-6 lg:col-span-2">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-base font-semibold text-white">Recent Customers</h2>
              <p className="mt-1 text-sm text-slate-400">
                Latest customer records synced from your PostgreSQL database.
              </p>
            </div>
            <Link
              to="/dashboard/customers"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-purple-600 px-4 py-2.5 text-sm font-medium text-white shadow-lg shadow-purple-600/20 transition-colors hover:bg-purple-500"
            >
              Manage Customers
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          {loading ? (
            <div className="mt-6 flex items-center justify-center gap-2 rounded-xl border border-slate-800/80 bg-navy-950/60 p-8 text-sm text-slate-400">
              <Loader2 className="h-4 w-4 animate-spin text-purple-400" />
              <span>Loading recent customers...</span>
            </div>
          ) : recentCustomers.length === 0 ? (
            <div className="mt-6 rounded-xl border border-dashed border-slate-800 bg-navy-950/60 p-8 text-center">
              <Database className="mx-auto h-7 w-7 text-slate-500" />
              <p className="mt-3 text-sm font-medium text-slate-300">No customers added yet</p>
              <p className="mt-1 text-xs text-slate-500">
                Create your first record on the Customers page to see recent activity here.
              </p>
            </div>
          ) : (
            <div className="mt-6 divide-y divide-slate-800/70 rounded-xl border border-slate-800/80 bg-navy-950/40">
              {recentCustomers.map((customer) => (
                <div
                  key={customer.id}
                  className="flex items-center justify-between gap-4 px-4 py-3 text-sm"
                >
                  <div className="min-w-0">
                    <p className="truncate font-medium text-white">{customer.name}</p>
                    <p className="truncate text-xs text-slate-400">
                      {customer.company ? `${customer.company} · ` : ''}
                      {customer.email}
                    </p>
                  </div>
                  <CustomerStatusBadge status={customer.status} />
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="rounded-2xl border border-slate-800/80 bg-navy-900/90 p-6">
          <h2 className="text-base font-semibold text-white">Workspace Status</h2>
          <p className="mt-1 text-xs text-slate-400">Active platform capabilities:</p>

          <ul className="mt-5 space-y-3 text-sm">
            <li className="flex items-start gap-2.5 text-slate-300">
              <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-emerald-400" />
              <span>Supabase client &amp; environment variables configured</span>
            </li>
            <li className="flex items-start gap-2.5 text-slate-300">
              <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-emerald-400" />
              <span>Authentication &amp; protected dashboard routes active</span>
            </li>
            <li className="flex items-start gap-2.5 text-slate-300">
              <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-emerald-400" />
              <span>PostgreSQL Customer CRUD with Row Level Security active</span>
            </li>
          </ul>

          <div className="mt-6 border-t border-slate-800/80 pt-4">
            <Link
              to="/dashboard/profile"
              className="text-xs font-medium text-purple-400 transition-colors hover:text-purple-300"
            >
              Manage Account Profile &rarr;
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

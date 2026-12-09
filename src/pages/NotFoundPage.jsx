import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'
import { BrandLogo } from '../components/BrandLogo'

/**
 * NotFoundPage renders a minimal 404 fallback route.
 */
export function NotFoundPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-navy-950 px-4 text-center">
      <BrandLogo />
      <p className="mt-8 text-xs font-semibold tracking-widest text-purple-400 uppercase">404</p>
      <h1 className="mt-2 text-3xl font-bold tracking-tight text-white">Page not found</h1>
      <p className="mt-2 max-w-md text-sm text-slate-400">
        The route you requested does not exist in this Nexora workspace.
      </p>
      <div className="mt-6 flex items-center gap-3">
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-xl bg-purple-600 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-purple-500"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Link>
        <Link
          to="/dashboard"
          className="rounded-xl border border-slate-700 bg-navy-900 px-4 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:bg-navy-800"
        >
          Dashboard
        </Link>
      </div>
    </div>
  )
}

import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'
import { BrandLogo } from './BrandLogo'

/**
 * AuthLayout wraps authentication pages with a dark navy and purple backdrop.
 */
export function AuthLayout({ title, subtitle, footerText, footerLinkText, footerLinkTo, children }) {
  return (
    <div className="relative flex min-h-screen flex-col justify-center overflow-hidden bg-navy-950 px-4 py-12 sm:px-6 lg:px-8">
      {/* Ambient purple radial accents */}
      <div className="pointer-events-none absolute -top-32 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-purple-600/20 blur-3xl" />
      <div className="pointer-events-none absolute right-0 bottom-0 h-80 w-80 rounded-full bg-indigo-600/10 blur-3xl" />

      <div className="relative mx-auto w-full max-w-md">
        <div className="mb-8 flex items-center justify-between">
          <BrandLogo />
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-sm text-slate-400 transition-colors hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            Home
          </Link>
        </div>

        <div className="rounded-2xl border border-slate-800/80 bg-navy-900/90 p-6 shadow-2xl shadow-black/40 backdrop-blur-xl sm:p-8">
          <div className="mb-6">
            <h1 className="text-2xl font-semibold tracking-tight text-white">{title}</h1>
            <p className="mt-1.5 text-sm text-slate-400">{subtitle}</p>
          </div>

          {children}

          <p className="mt-6 text-center text-sm text-slate-400">
            {footerText}{' '}
            <Link
              to={footerLinkTo}
              className="font-medium text-purple-400 transition-colors hover:text-purple-300"
            >
              {footerLinkText}
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}

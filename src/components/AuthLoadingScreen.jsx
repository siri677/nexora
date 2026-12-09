import { Loader2 } from 'lucide-react'
import { BrandLogo } from './BrandLogo'

/**
 * AuthLoadingScreen renders a full-viewport session check indicator matching the Nexora theme.
 */
export function AuthLoadingScreen({ message = 'Checking your session...' }) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-navy-950 px-4 text-slate-100">
      <BrandLogo />
      <div className="mt-6 flex items-center gap-2.5 rounded-xl border border-slate-800/80 bg-navy-900/90 px-4 py-2.5 text-sm text-slate-300">
        <Loader2 className="h-4 w-4 animate-spin text-purple-400" />
        <span>{message}</span>
      </div>
    </div>
  )
}

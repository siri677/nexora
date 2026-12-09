import { Layers } from 'lucide-react'
import { Link } from 'react-router-dom'

/**
 * BrandLogo renders the Nexora mark and wordmark, linking to the landing page by default.
 */
export function BrandLogo({ to = '/', size = 'md' }) {
  const iconBox = size === 'sm' ? 'h-8 w-8 rounded-lg' : 'h-9 w-9 rounded-xl'
  const iconSize = size === 'sm' ? 'h-4 w-4' : 'h-5 w-5'
  const textSize = size === 'sm' ? 'text-lg' : 'text-xl'

  return (
    <Link
      to={to}
      className="inline-flex items-center gap-2.5 font-semibold tracking-tight text-white transition-opacity hover:opacity-90"
    >
      <span
        className={`inline-flex ${iconBox} items-center justify-center bg-gradient-to-br from-purple-500 to-indigo-600 shadow-lg shadow-purple-500/25 ring-1 ring-white/15`}
      >
        <Layers className={`${iconSize} text-white`} />
      </span>
      <span className={textSize}>
        Nex<span className="text-purple-400">ora</span>
      </span>
    </Link>
  )
}

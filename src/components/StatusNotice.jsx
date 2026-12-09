import { AlertCircle, CheckCircle2, Info } from 'lucide-react'

const VARIANTS = {
  info: {
    container: 'border-purple-500/25 bg-purple-500/10 text-purple-100',
    icon: 'text-purple-400',
    description: 'text-purple-200/80',
    Icon: Info,
  },
  error: {
    container: 'border-red-500/30 bg-red-500/10 text-red-100',
    icon: 'text-red-400',
    description: 'text-red-200/85',
    Icon: AlertCircle,
  },
  success: {
    container: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-100',
    icon: 'text-emerald-400',
    description: 'text-emerald-200/85',
    Icon: CheckCircle2,
  },
}

/**
 * StatusNotice displays a themed informational, error, or success alert banner.
 */
export function StatusNotice({ title, description, variant = 'info' }) {
  const styles = VARIANTS[variant] ?? VARIANTS.info
  const { Icon } = styles

  return (
    <div
      role={variant === 'error' ? 'alert' : 'status'}
      className={`flex items-start gap-3 rounded-xl border px-4 py-3 text-sm ${styles.container}`}
    >
      <Icon className={`mt-0.5 h-4 w-4 shrink-0 ${styles.icon}`} />
      <div className="space-y-0.5">
        {title && <p className="font-medium text-white">{title}</p>}
        {description && (
          <p className={`text-xs leading-relaxed ${styles.description}`}>{description}</p>
        )}
      </div>
    </div>
  )
}

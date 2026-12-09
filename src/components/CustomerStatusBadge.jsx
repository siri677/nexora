const STATUS_STYLES = {
  Active: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300',
  Lead: 'border-purple-500/30 bg-purple-500/15 text-purple-300',
  Inactive: 'border-slate-600/50 bg-slate-700/25 text-slate-300',
}

/**
 * CustomerStatusBadge renders a consistent dark-theme pill for customer status values.
 */
export function CustomerStatusBadge({ status }) {
  const style = STATUS_STYLES[status] ?? STATUS_STYLES.Inactive
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${style}`}
    >
      {status || 'Inactive'}
    </span>
  )
}

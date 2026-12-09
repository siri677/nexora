import { AlertTriangle, Loader2, X } from 'lucide-react'
import { useState } from 'react'
import { StatusNotice } from './StatusNotice'

/**
 * DeleteCustomerModal asks for explicit confirmation before deleting a customer record.
 */
export function DeleteCustomerModal({ customer, onClose, onConfirm }) {
  const [deleting, setDeleting] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')

  if (!customer) return null

  async function handleConfirm() {
    setErrorMessage('')
    setDeleting(true)
    try {
      await onConfirm(customer)
      onClose()
    } catch (error) {
      setErrorMessage(error?.message || 'Unable to delete customer record. Please try again.')
    } finally {
      setDeleting(false)
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="delete-customer-title"
    >
      <div className="w-full max-w-md rounded-2xl border border-slate-800 bg-navy-900 shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-800/80 px-6 py-4">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-red-500/15 text-red-400 ring-1 ring-red-500/30">
              <AlertTriangle className="h-4 w-4" />
            </span>
            <h2 id="delete-customer-title" className="text-base font-semibold text-white">
              Delete Customer
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            disabled={deleting}
            className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-navy-800 hover:text-white disabled:opacity-50"
            aria-label="Close confirmation dialog"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-4 p-6">
          {errorMessage && (
            <StatusNotice variant="error" title="Delete failed" description={errorMessage} />
          )}

          <p className="text-sm leading-relaxed text-slate-300">
            Are you sure you want to permanently delete{' '}
            <span className="font-semibold text-white">{customer.name}</span>
            {customer.email ? ` (${customer.email})` : ''}? This action cannot be undone.
          </p>

          <div className="flex items-center justify-end gap-3 border-t border-slate-800/80 pt-4">
            <button
              type="button"
              onClick={onClose}
              disabled={deleting}
              className="rounded-xl border border-slate-700 px-4 py-2 text-sm font-medium text-slate-300 transition-colors hover:bg-navy-800 hover:text-white disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleConfirm}
              disabled={deleting}
              className="inline-flex items-center gap-2 rounded-xl bg-red-600 px-4 py-2 text-sm font-medium text-white shadow-lg shadow-red-600/20 transition-colors hover:bg-red-500 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {deleting && <Loader2 className="h-4 w-4 animate-spin" />}
              {deleting ? 'Deleting...' : 'Delete Customer'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

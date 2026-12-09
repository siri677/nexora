import { Loader2, X } from 'lucide-react'
import { useState } from 'react'
import { CUSTOMER_STATUSES } from '../services/customers'
import { StatusNotice } from './StatusNotice'

const INITIAL_FORM = {
  name: '',
  email: '',
  company: '',
  phone: '',
  status: 'Active',
  notes: '',
}

/**
 * CustomerModal renders the create/edit customer form modal connected to Supabase CRUD.
 */
export function CustomerModal({ isOpen, onClose, onSave, initialCustomer = null }) {
  const [form, setForm] = useState(() =>
    initialCustomer
      ? {
          name: initialCustomer.name ?? '',
          email: initialCustomer.email ?? '',
          company: initialCustomer.company ?? '',
          phone: initialCustomer.phone ?? '',
          status: initialCustomer.status ?? 'Active',
          notes: initialCustomer.notes ?? '',
        }
      : INITIAL_FORM,
  )
  const [submitting, setSubmitting] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')

  if (!isOpen) return null

  const isEditing = Boolean(initialCustomer)

  function handleChange(event) {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setErrorMessage('')

    if (!form.name.trim()) {
      setErrorMessage('Customer name is required.')
      return
    }
    if (!form.email.trim()) {
      setErrorMessage('Customer email is required.')
      return
    }

    setSubmitting(true)
    try {
      await onSave(form)
      onClose()
    } catch (error) {
      setErrorMessage(error?.message || 'Unable to save customer record. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="customer-modal-title"
    >
      <div className="w-full max-w-lg rounded-2xl border border-slate-800 bg-navy-900 shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-800/80 px-6 py-4">
          <div>
            <h2 id="customer-modal-title" className="text-lg font-semibold text-white">
              {isEditing ? 'Edit Customer' : 'Add Customer'}
            </h2>
            <p className="text-xs text-slate-400">
              {isEditing ? 'Update customer record details.' : 'Create a new customer profile.'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            disabled={submitting}
            className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-navy-800 hover:text-white disabled:opacity-50"
            aria-label="Close modal"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 p-6">
          {errorMessage && (
            <StatusNotice variant="error" title="Save failed" description={errorMessage} />
          )}

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="customer-name" className="mb-1.5 block text-xs font-medium text-slate-300">
                Full Name
              </label>
              <input
                id="customer-name"
                name="name"
                type="text"
                required
                disabled={submitting}
                value={form.name}
                onChange={handleChange}
                placeholder="Alex Rivera"
                className="w-full rounded-xl border border-slate-700/80 bg-navy-950 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 outline-none transition-colors focus:border-purple-500 focus:ring-1 focus:ring-purple-500 disabled:opacity-60"
              />
            </div>

            <div>
              <label htmlFor="customer-email" className="mb-1.5 block text-xs font-medium text-slate-300">
                Email Address
              </label>
              <input
                id="customer-email"
                name="email"
                type="email"
                required
                disabled={submitting}
                value={form.email}
                onChange={handleChange}
                placeholder="alex@company.com"
                className="w-full rounded-xl border border-slate-700/80 bg-navy-950 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 outline-none transition-colors focus:border-purple-500 focus:ring-1 focus:ring-purple-500 disabled:opacity-60"
              />
            </div>

            <div>
              <label htmlFor="customer-company" className="mb-1.5 block text-xs font-medium text-slate-300">
                Company
              </label>
              <input
                id="customer-company"
                name="company"
                type="text"
                disabled={submitting}
                value={form.company}
                onChange={handleChange}
                placeholder="Acme Corp"
                className="w-full rounded-xl border border-slate-700/80 bg-navy-950 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 outline-none transition-colors focus:border-purple-500 focus:ring-1 focus:ring-purple-500 disabled:opacity-60"
              />
            </div>

            <div>
              <label htmlFor="customer-phone" className="mb-1.5 block text-xs font-medium text-slate-300">
                Phone
              </label>
              <input
                id="customer-phone"
                name="phone"
                type="tel"
                disabled={submitting}
                value={form.phone}
                onChange={handleChange}
                placeholder="+1 (555) 010-2040"
                className="w-full rounded-xl border border-slate-700/80 bg-navy-950 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 outline-none transition-colors focus:border-purple-500 focus:ring-1 focus:ring-purple-500 disabled:opacity-60"
              />
            </div>
          </div>

          <div>
            <label htmlFor="customer-status" className="mb-1.5 block text-xs font-medium text-slate-300">
              Account Status
            </label>
            <select
              id="customer-status"
              name="status"
              disabled={submitting}
              value={form.status}
              onChange={handleChange}
              className="w-full rounded-xl border border-slate-700/80 bg-navy-950 px-3.5 py-2.5 text-sm text-white outline-none transition-colors focus:border-purple-500 focus:ring-1 focus:ring-purple-500 disabled:opacity-60"
            >
              {CUSTOMER_STATUSES.map((statusOption) => (
                <option key={statusOption} value={statusOption}>
                  {statusOption}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="customer-notes" className="mb-1.5 block text-xs font-medium text-slate-300">
              Notes
            </label>
            <textarea
              id="customer-notes"
              name="notes"
              rows={3}
              disabled={submitting}
              value={form.notes}
              onChange={handleChange}
              placeholder="Account context, onboarding details, or next steps..."
              className="w-full resize-none rounded-xl border border-slate-700/80 bg-navy-950 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 outline-none transition-colors focus:border-purple-500 focus:ring-1 focus:ring-purple-500 disabled:opacity-60"
            />
          </div>

          <div className="flex items-center justify-end gap-3 border-t border-slate-800/80 pt-4">
            <button
              type="button"
              onClick={onClose}
              disabled={submitting}
              className="rounded-xl border border-slate-700 px-4 py-2 text-sm font-medium text-slate-300 transition-colors hover:bg-navy-800 hover:text-white disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center gap-2 rounded-xl bg-purple-600 px-4 py-2 text-sm font-medium text-white shadow-lg shadow-purple-600/25 transition-colors hover:bg-purple-500 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
              {submitting
                ? isEditing
                  ? 'Saving...'
                  : 'Creating...'
                : isEditing
                  ? 'Save Changes'
                  : 'Create Customer'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

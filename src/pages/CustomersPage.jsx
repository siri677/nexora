import { Loader2, Pencil, Plus, RefreshCw, Search, Trash2, Users } from 'lucide-react'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { CustomerModal } from '../components/CustomerModal'
import { CustomerStatusBadge } from '../components/CustomerStatusBadge'
import { DeleteCustomerModal } from '../components/DeleteCustomerModal'
import { StatusNotice } from '../components/StatusNotice'
import {
  CUSTOMER_STATUSES,
  createCustomer,
  deleteCustomer,
  fetchCustomers,
  updateCustomer,
} from '../services/customers'

const STATUS_FILTERS = ['All', ...CUSTOMER_STATUSES]

/**
 * CustomersPage provides full Customer Management CRUD, search, and status filtering via Supabase.
 */
export function CustomersPage() {
  const [customers, setCustomers] = useState([])
  const [loading, setLoading] = useState(true)
  const [errorMessage, setErrorMessage] = useState('')
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')
  const [modalOpen, setModalOpen] = useState(false)
  const [editingCustomer, setEditingCustomer] = useState(null)
  const [deletingCustomer, setDeletingCustomer] = useState(null)

  const loadCustomers = useCallback(async () => {
    setErrorMessage('')
    setLoading(true)
    try {
      const data = await fetchCustomers()
      setCustomers(data)
    } catch (error) {
      setErrorMessage(error?.message || 'Unable to load customers from Supabase.')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    let isMounted = true

    async function runInitialFetch() {
      try {
        const data = await fetchCustomers()
        if (isMounted) {
          setCustomers(data)
          setErrorMessage('')
        }
      } catch (error) {
        if (isMounted) {
          setErrorMessage(error?.message || 'Unable to load customers from Supabase.')
        }
      } finally {
        if (isMounted) {
          setLoading(false)
        }
      }
    }

    runInitialFetch()

    return () => {
      isMounted = false
    }
  }, [])

  const statusCounts = useMemo(() => {
    const counts = { All: customers.length, Active: 0, Lead: 0, Inactive: 0 }
    for (const customer of customers) {
      if (customer.status in counts) {
        counts[customer.status] += 1
      }
    }
    return counts
  }, [customers])

  const filteredCustomers = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()

    return customers.filter((customer) => {
      if (statusFilter !== 'All' && customer.status !== statusFilter) {
        return false
      }
      if (!query) return true

      return [customer.name, customer.email, customer.company].some((field) =>
        (field ?? '').toLowerCase().includes(query),
      )
    })
  }, [customers, searchQuery, statusFilter])

  function openCreateModal() {
    setEditingCustomer(null)
    setModalOpen(true)
  }

  function openEditModal(customer) {
    setEditingCustomer(customer)
    setModalOpen(true)
  }

  function closeCustomerModal() {
    setModalOpen(false)
    setEditingCustomer(null)
  }

  async function handleSaveCustomer(formValues) {
    if (editingCustomer) {
      await updateCustomer(editingCustomer.id, formValues)
    } else {
      await createCustomer(formValues)
    }
    await loadCustomers()
  }

  async function handleConfirmDelete(customer) {
    await deleteCustomer(customer.id)
    await loadCustomers()
  }

  function clearFilters() {
    setSearchQuery('')
    setStatusFilter('All')
  }

  const hasActiveFilters = Boolean(searchQuery.trim()) || statusFilter !== 'All'

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-lg font-semibold text-white">Customers</h2>
          <p className="text-sm text-slate-400">
            Search, filter, and manage customer records in your Nexora workspace.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={loadCustomers}
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-700/80 bg-navy-900 px-3.5 py-2.5 text-sm font-medium text-slate-300 transition-colors hover:bg-navy-800 hover:text-white disabled:opacity-60"
            aria-label="Refresh customers"
          >
            <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
            <span className="hidden sm:inline">Refresh</span>
          </button>
          <button
            type="button"
            onClick={openCreateModal}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-purple-600 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-purple-600/25 transition-colors hover:bg-purple-500"
          >
            <Plus className="h-4 w-4" />
            Add Customer
          </button>
        </div>
      </div>

      {errorMessage && (
        <div className="space-y-3">
          <StatusNotice variant="error" title="Could not load customers" description={errorMessage} />
        </div>
      )}

      {/* Search & Status Filter Toolbar */}
      <div className="flex flex-col gap-3 rounded-2xl border border-slate-800/80 bg-navy-900/90 p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 sm:max-w-sm">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-500" />
          <input
            type="search"
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            placeholder="Search by name, email, or company..."
            aria-label="Search customers"
            className="w-full rounded-xl border border-slate-700/80 bg-navy-950 py-2 pr-4 pl-10 text-sm text-white placeholder-slate-500 outline-none transition-colors focus:border-purple-500 focus:ring-1 focus:ring-purple-500"
          />
        </div>

        <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter by status">
          {STATUS_FILTERS.map((status) => {
            const active = statusFilter === status
            return (
              <button
                key={status}
                type="button"
                onClick={() => setStatusFilter(status)}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? 'bg-purple-600/20 text-purple-300 ring-1 ring-purple-500/40'
                    : 'bg-navy-950/70 text-slate-400 hover:bg-navy-800 hover:text-slate-200'
                }`}
              >
                <span>{status}</span>
                <span className="text-[11px] opacity-75">{statusCounts[status]}</span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Customer List / Table */}
      <div className="overflow-hidden rounded-2xl border border-slate-800/80 bg-navy-900/90">
        {loading && customers.length === 0 ? (
          <div className="flex flex-col items-center justify-center gap-3 px-6 py-16 text-center">
            <Loader2 className="h-6 w-6 animate-spin text-purple-400" />
            <p className="text-sm text-slate-400">Loading customers...</p>
          </div>
        ) : filteredCustomers.length === 0 ? (
          <div className="px-6 py-14 text-center">
            <div className="mx-auto max-w-sm">
              <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-purple-500/10 text-purple-400 ring-1 ring-purple-500/20">
                <Users className="h-5 w-5" />
              </div>
              <p className="text-sm font-medium text-slate-200">
                {customers.length === 0 ? 'No customers yet' : 'No matching customers'}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-slate-500">
                {customers.length === 0
                  ? 'Add your first customer record to start tracking contacts and account statuses.'
                  : 'Try adjusting your search query or status filter.'}
              </p>
              <div className="mt-4 flex justify-center">
                {hasActiveFilters ? (
                  <button
                    type="button"
                    onClick={clearFilters}
                    className="rounded-xl border border-slate-700 px-4 py-2 text-xs font-medium text-slate-300 transition-colors hover:bg-navy-800 hover:text-white"
                  >
                    Clear filters
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={openCreateModal}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-purple-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-purple-500"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    Add Customer
                  </button>
                )}
              </div>
            </div>
          </div>
        ) : (
          <>
            {/* Desktop Table */}
            <div className="hidden overflow-x-auto md:block">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-800/80 bg-navy-950/50 text-xs font-semibold tracking-wider text-slate-400 uppercase">
                    <th className="px-6 py-3.5">Customer</th>
                    <th className="px-6 py-3.5">Company</th>
                    <th className="px-6 py-3.5">Status</th>
                    <th className="px-6 py-3.5">Phone</th>
                    <th className="px-6 py-3.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/70">
                  {filteredCustomers.map((customer) => (
                    <tr key={customer.id} className="transition-colors hover:bg-navy-800/40">
                      <td className="px-6 py-4">
                        <p className="font-medium text-white">{customer.name}</p>
                        <p className="text-xs text-slate-400">{customer.email}</p>
                      </td>
                      <td className="px-6 py-4">
                        <p className="text-slate-200">{customer.company || '—'}</p>
                        {customer.notes && (
                          <p className="mt-0.5 max-w-xs truncate text-xs text-slate-500">
                            {customer.notes}
                          </p>
                        )}
                      </td>
                      <td className="px-6 py-4">
                        <CustomerStatusBadge status={customer.status} />
                      </td>
                      <td className="px-6 py-4 text-slate-300">{customer.phone || '—'}</td>
                      <td className="px-6 py-4">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            type="button"
                            onClick={() => openEditModal(customer)}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700/80 bg-navy-950/70 px-2.5 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:border-purple-500/40 hover:text-white"
                            aria-label={`Edit ${customer.name}`}
                          >
                            <Pencil className="h-3.5 w-3.5" />
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={() => setDeletingCustomer(customer)}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700/80 bg-navy-950/70 px-2.5 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:border-red-500/40 hover:bg-red-500/10 hover:text-red-300"
                            aria-label={`Delete ${customer.name}`}
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile Cards */}
            <div className="divide-y divide-slate-800/70 md:hidden">
              {filteredCustomers.map((customer) => (
                <div key={customer.id} className="space-y-3 p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="truncate font-medium text-white">{customer.name}</p>
                      <p className="truncate text-xs text-slate-400">{customer.email}</p>
                    </div>
                    <CustomerStatusBadge status={customer.status} />
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div>
                      <span className="block text-[11px] text-slate-500">Company</span>
                      <span className="text-slate-300">{customer.company || '—'}</span>
                    </div>
                    <div>
                      <span className="block text-[11px] text-slate-500">Phone</span>
                      <span className="text-slate-300">{customer.phone || '—'}</span>
                    </div>
                  </div>

                  {customer.notes && (
                    <p className="line-clamp-2 text-xs text-slate-400">{customer.notes}</p>
                  )}

                  <div className="flex items-center justify-end gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => openEditModal(customer)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700/80 bg-navy-950/70 px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:border-purple-500/40 hover:text-white"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => setDeletingCustomer(customer)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700/80 bg-navy-950/70 px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:border-red-500/40 hover:bg-red-500/10 hover:text-red-300"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>

      {modalOpen && (
        <CustomerModal
          key={editingCustomer?.id ?? 'new'}
          isOpen={modalOpen}
          onClose={closeCustomerModal}
          onSave={handleSaveCustomer}
          initialCustomer={editingCustomer}
        />
      )}

      <DeleteCustomerModal
        key={deletingCustomer?.id ?? 'none'}
        customer={deletingCustomer}
        onClose={() => setDeletingCustomer(null)}
        onConfirm={handleConfirmDelete}
      />
    </div>
  )
}

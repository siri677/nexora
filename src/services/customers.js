import { supabase } from '../lib/supabase'

export const CUSTOMER_STATUSES = ['Active', 'Lead', 'Inactive']

const CUSTOMER_COLUMNS =
  'id, user_id, name, email, phone, company, status, notes, created_at, updated_at'

async function requireSessionUserId() {
  const {
    data: { session },
    error,
  } = await supabase.auth.getSession()

  if (error) {
    throw new Error(error.message || 'Unable to verify your authentication session.')
  }

  if (!session?.user?.id) {
    throw new Error('You must be signed in to access customer records.')
  }

  return session.user.id
}

function sanitizeCustomerInput(input) {
  const name = input.name?.trim() ?? ''
  const email = input.email?.trim() ?? ''

  if (!name) {
    throw new Error('Customer name is required.')
  }
  if (!email) {
    throw new Error('Customer email is required.')
  }

  const status = CUSTOMER_STATUSES.includes(input.status) ? input.status : 'Active'

  return {
    name,
    email,
    phone: input.phone?.trim() || null,
    company: input.company?.trim() || null,
    status,
    notes: input.notes?.trim() || null,
  }
}

/**
 * Fetches all customer records accessible to the authenticated user (scoped by RLS).
 */
export async function fetchCustomers() {
  await requireSessionUserId()

  const { data, error } = await supabase
    .from('customers')
    .select(CUSTOMER_COLUMNS)
    .order('created_at', { ascending: false })

  if (error) {
    throw new Error(error.message || 'Failed to load customers from Supabase.')
  }

  return data ?? []
}

/**
 * Creates a customer record owned by the currently authenticated Supabase session user.
 */
export async function createCustomer(input) {
  const userId = await requireSessionUserId()
  const sanitized = sanitizeCustomerInput(input)

  const { data, error } = await supabase
    .from('customers')
    .insert({
      ...sanitized,
      user_id: userId,
    })
    .select(CUSTOMER_COLUMNS)
    .single()

  if (error) {
    throw new Error(error.message || 'Failed to create customer record.')
  }

  return data
}

/**
 * Updates an existing customer record belonging to the authenticated user.
 */
export async function updateCustomer(customerId, input) {
  if (!customerId) {
    throw new Error('Customer ID is required to update a record.')
  }

  const userId = await requireSessionUserId()
  const sanitized = sanitizeCustomerInput(input)

  const { data, error } = await supabase
    .from('customers')
    .update({
      ...sanitized,
      updated_at: new Date().toISOString(),
    })
    .eq('id', customerId)
    .eq('user_id', userId)
    .select(CUSTOMER_COLUMNS)
    .single()

  if (error) {
    throw new Error(error.message || 'Failed to update customer record.')
  }

  return data
}

/**
 * Deletes a customer record belonging to the authenticated user.
 */
export async function deleteCustomer(customerId) {
  if (!customerId) {
    throw new Error('Customer ID is required to delete a record.')
  }

  const userId = await requireSessionUserId()

  const { error } = await supabase
    .from('customers')
    .delete()
    .eq('id', customerId)
    .eq('user_id', userId)

  if (error) {
    throw new Error(error.message || 'Failed to delete customer record.')
  }
}

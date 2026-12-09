import { createClient } from '@supabase/supabase-js'

function parseSupabaseUrl(rawUrl) {
  const trimmed = rawUrl?.trim()
  if (!trimmed) {
    throw new Error(
      'Missing Supabase environment variable: VITE_SUPABASE_URL must be defined in .env.local.',
    )
  }

  let parsed
  try {
    parsed = new URL(trimmed)
  } catch {
    throw new Error(
      'Invalid VITE_SUPABASE_URL: must be a valid URL such as https://<project-ref>.supabase.co.',
    )
  }

  if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
    throw new Error('Invalid VITE_SUPABASE_URL: URL protocol must be http or https.')
  }

  if (parsed.pathname !== '/' || parsed.search || parsed.hash) {
    throw new Error(
      'Invalid VITE_SUPABASE_URL: provide only the base project URL without extra paths (e.g. remove /rest/v1 or /auth/v1).',
    )
  }

  return parsed.origin
}

const supabaseUrl = parseSupabaseUrl(import.meta.env.VITE_SUPABASE_URL)
const supabasePublishableKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY?.trim()

if (!supabasePublishableKey) {
  throw new Error(
    'Missing Supabase environment variable: VITE_SUPABASE_PUBLISHABLE_KEY must be defined in .env.local.',
  )
}

/**
 * Shared Supabase browser client initialized from Vite public environment variables.
 */
export const supabase = createClient(supabaseUrl, supabasePublishableKey)

import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'
import { AuthContext } from './authContext'

/**
 * AuthProvider manages Supabase session persistence and exposes auth actions via context.
 */
export function AuthProvider({ children }) {
  const [session, setSession] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let isMounted = true

    async function initializeSession() {
      try {
        const { data, error } = await supabase.auth.getSession()
        if (!isMounted) return
        if (error) {
          setSession(null)
        } else {
          setSession(data.session ?? null)
        }
      } finally {
        if (isMounted) {
          setLoading(false)
        }
      }
    }

    initializeSession()

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      if (!isMounted) return
      setSession(nextSession ?? null)
      setLoading(false)
    })

    return () => {
      isMounted = false
      subscription.unsubscribe()
    }
  }, [])

  async function signUp({ email, password, fullName, company }) {
    const metadata = {}
    if (fullName?.trim()) metadata.full_name = fullName.trim()
    if (company?.trim()) metadata.company = company.trim()

    return supabase.auth.signUp({
      email: email.trim(),
      password,
      options: {
        data: metadata,
      },
    })
  }

  async function signIn({ email, password }) {
    return supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    })
  }

  async function signOut() {
    return supabase.auth.signOut()
  }

  async function updateUserProfile({ fullName, role, company }) {
    return supabase.auth.updateUser({
      data: {
        full_name: fullName.trim(),
        role: role.trim(),
        company: company.trim(),
      },
    })
  }

  const value = {
    session,
    user: session?.user ?? null,
    loading,
    signUp,
    signIn,
    signOut,
    updateUserProfile,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

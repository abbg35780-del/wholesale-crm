'use client'

import './globals.css'
import { useEffect, useState } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import { CRMProvider, useCRM } from '@/lib/CRMContext'
import Navigation from '@/components/Navigation'
import { supabase } from '@/lib/supabase'

/**
 * Handles auth redirects and the loading state while Supabase resolves session.
 * Renders a spinner on protected routes until auth is confirmed.
 */
function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const router = useRouter()
  const { isLoading, isSupabaseConfigured } = useCRM()

  // If Supabase is configured, guard all non-login routes
  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) return

    supabase.auth.getSession().then(({ data: { session } }) => {
      if (!session && pathname !== '/login') {
        router.replace('/login')
      }
      if (session && pathname === '/login') {
        router.replace('/leads')
      }
    })

    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === 'SIGNED_OUT' && pathname !== '/login') {
        router.replace('/login')
      }
      if (event === 'SIGNED_IN' && pathname === '/login') {
        router.replace('/leads')
      }
    })

    return () => subscription.unsubscribe()
  }, [isSupabaseConfigured, pathname, router])

  // Login page: no sidebar, no loading gate
  if (pathname === '/login') {
    return <>{children}</>
  }

  // Show spinner while Supabase resolves auth + initial data fetch
  if (isSupabaseConfigured && isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-2 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
          <p className="text-sm text-gray-500">Loading…</p>
        </div>
      </div>
    )
  }

  return (
    <div className="flex min-h-screen">
      <Navigation />
      <main className="ml-64 flex-1 min-h-screen bg-gray-50">{children}</main>
    </div>
  )
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <title>WholesaleCRM</title>
        <meta name="description" content="CRM for real estate wholesaling teams" />
      </head>
      <body>
        <CRMProvider>
          <AppShell>{children}</AppShell>
        </CRMProvider>
      </body>
    </html>
  )
}

import { createClient, SupabaseClient } from '@supabase/supabase-js'

const url = process.env.NEXT_PUBLIC_SUPABASE_URL
const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

// Returns null when env vars are not set (demo / local-only mode)
export const supabase: SupabaseClient | null =
  url && key ? createClient(url, key) : null

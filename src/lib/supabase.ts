import { createClient, SupabaseClient } from '@supabase/supabase-js'

// Lazy singletons — created on first use, never at import time, so builds succeed without env vars
let _supabase: SupabaseClient | null = null
let _supabaseAdmin: SupabaseClient | null = null

export function getSupabase() {
  if (!_supabase) {
    _supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    )
  }
  return _supabase
}

export function getSupabaseAdmin() {
  if (!_supabaseAdmin) {
    _supabaseAdmin = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY!,
      { auth: { autoRefreshToken: false, persistSession: false } },
    )
  }
  return _supabaseAdmin
}

// Keep named exports for backward compat — these are proxies, not module-level clients
export const supabase = new Proxy({} as SupabaseClient, {
  get: (_, prop) => (getSupabase() as never)[prop],
})
export const supabaseAdmin = new Proxy({} as SupabaseClient, {
  get: (_, prop) => (getSupabaseAdmin() as never)[prop],
})

export type Candidate = {
  id: string
  name: string
  age: number | null
  phone: string
  email: string | null
  city: string
  education: string | null
  experience: string | null
  job_types: string[] | null
  skills: string | null
  plan: string | null
  amount_paid: number
  payment_status: 'pending' | 'paid' | 'failed'
  razorpay_order_id: string | null
  razorpay_payment_id: string | null
  bond_number: string | null
  bond_issued_at: string | null
  notes: string | null
  created_at: string
}

export type JobListing = {
  id: string
  company_name: string
  contact_person: string | null
  contact_phone: string | null
  role: string
  city: string
  salary_min: number | null
  salary_max: number | null
  openings: number
  description: string | null
  requirements: string | null
  is_active: boolean
  created_at: string
}

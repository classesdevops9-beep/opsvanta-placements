import { createClient } from '@supabase/supabase-js'

const url = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://placeholder.supabase.co'
const anon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'placeholder-anon-key'
const service = process.env.SUPABASE_SERVICE_ROLE_KEY || 'placeholder-service-key'

export const supabase = createClient(url, anon)

// Use supabaseAdmin in server-side code and API routes only
export const supabaseAdmin = createClient(url, service, {
  auth: { autoRefreshToken: false, persistSession: false },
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

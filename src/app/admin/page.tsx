export const dynamic = 'force-dynamic'

import { supabaseAdmin } from '@/lib/supabase'
import type { Candidate, JobListing } from '@/lib/supabase'
import AdminDashboard from './AdminDashboard'

async function getData() {
  const [{ data: candidates }, { data: jobs }] = await Promise.all([
    supabaseAdmin.from('candidates').select('*').order('created_at', { ascending: false }),
    supabaseAdmin.from('job_listings').select('*').order('created_at', { ascending: false }),
  ])
  return { candidates: candidates || [], jobs: jobs || [] }
}

export default async function AdminPage() {
  const { candidates, jobs } = await getData()

  const paid = candidates.filter((c: Candidate) => c.payment_status === 'paid')
  const pending = candidates.filter((c: Candidate) => c.payment_status === 'pending')
  const revenue = paid.reduce((sum: number, c: Candidate) => sum + (c.amount_paid || 0), 0)

  const stats = {
    total: candidates.length,
    paid: paid.length,
    pending: pending.length,
    revenue: Math.round(revenue / 100),
  }

  return <AdminDashboard candidates={candidates as Candidate[]} jobs={jobs as JobListing[]} stats={stats} />
}

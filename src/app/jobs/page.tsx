export const dynamic = 'force-dynamic'

import Link from 'next/link'
import { MapPin, Briefcase, IndianRupee, Users, ArrowRight } from 'lucide-react'
import { supabaseAdmin } from '@/lib/supabase'
import type { JobListing } from '@/lib/supabase'

async function getJobs(): Promise<JobListing[]> {
  try {
    const { data } = await supabaseAdmin
      .from('job_listings')
      .select('*')
      .eq('is_active', true)
      .order('created_at', { ascending: false })
    return data || []
  } catch {
    return []
  }
}

function salaryRange(min: number | null, max: number | null) {
  if (!min && !max) return 'Salary not disclosed'
  if (min && max) return `₹${(min / 1000).toFixed(0)}k–₹${(max / 1000).toFixed(0)}k/month`
  if (min) return `₹${(min / 1000).toFixed(0)}k+/month`
  return `Up to ₹${((max || 0) / 1000).toFixed(0)}k/month`
}

export default async function JobsPage() {
  const jobs = await getJobs()

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Nav */}
      <nav className="sticky top-0 z-50 border-b border-gray-100 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <Link href="/">
            <span className="text-xl font-bold text-indigo-600">Opsvanta</span>
            <span className="text-xl font-bold text-gray-900">Placements</span>
          </Link>
          <Link href="/register" className="btn-primary text-sm py-2 px-4">
            Register &amp; Get Placed
          </Link>
        </div>
      </nav>

      <div className="mx-auto max-w-4xl px-4 py-10">
        <div className="mb-8">
          <h1 className="text-2xl font-bold sm:text-3xl">Open Job Listings</h1>
          <p className="mt-2 text-gray-500">
            {jobs.length} active positions · Register to apply via our HR team
          </p>
        </div>

        {jobs.length === 0 ? (
          <div className="card py-16 text-center">
            <Briefcase className="mx-auto mb-4 h-12 w-12 text-gray-300" />
            <p className="text-gray-500">No job listings right now — check back soon.</p>
            <Link href="/register" className="btn-primary mt-4 inline-flex">Register &amp; Get Alerted</Link>
          </div>
        ) : (
          <div className="space-y-4">
            {jobs.map((job) => (
              <div key={job.id} className="card hover:shadow-md transition">
                <div className="mb-3 flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <h2 className="text-lg font-bold text-gray-900">{job.role}</h2>
                    <p className="text-sm font-medium text-gray-500">{job.company_name}</p>
                  </div>
                  <div className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
                    Hiring Now
                  </div>
                </div>

                <div className="mb-3 flex flex-wrap gap-4 text-sm text-gray-600">
                  <span className="flex items-center gap-1">
                    <MapPin className="h-4 w-4 text-gray-400" /> {job.city}
                  </span>
                  <span className="flex items-center gap-1">
                    <IndianRupee className="h-4 w-4 text-gray-400" /> {salaryRange(job.salary_min, job.salary_max)}
                  </span>
                  <span className="flex items-center gap-1">
                    <Users className="h-4 w-4 text-gray-400" /> {job.openings} opening{job.openings !== 1 ? 's' : ''}
                  </span>
                </div>

                {job.description && (
                  <p className="mb-3 text-sm text-gray-600 line-clamp-2">{job.description}</p>
                )}

                {job.requirements && (
                  <div className="mb-4 rounded-lg bg-gray-50 px-3 py-2 text-xs text-gray-500">
                    <strong>Requirements:</strong> {job.requirements}
                  </div>
                )}

                <Link href={`/register?job=${job.id}`} className="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-600 hover:text-indigo-800">
                  Apply via Opsvanta HR <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            ))}
          </div>
        )}

        <div className="mt-10 rounded-2xl bg-indigo-600 p-8 text-center text-white">
          <h2 className="mb-2 text-xl font-bold">Don't see the right job?</h2>
          <p className="mb-5 text-indigo-200 text-sm">Register with us and our HR team will find the right job for you personally.</p>
          <Link href="/register" className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 font-bold text-indigo-700 hover:bg-indigo-50 transition">
            Register Now — Free <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  )
}

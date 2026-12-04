'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Users, IndianRupee, Clock, CheckCircle2, MessageCircle, LogOut, Plus, Briefcase, X, Loader2 } from 'lucide-react'
import type { Candidate, JobListing } from '@/lib/supabase'

type Stats = { total: number; paid: number; pending: number; revenue: number }

type Props = { candidates: Candidate[]; jobs: JobListing[]; stats: Stats }

const PLAN_COLOR: Record<string, string> = {
  basic: 'bg-gray-100 text-gray-700',
  bond: 'bg-indigo-100 text-indigo-700',
  priority: 'bg-purple-100 text-purple-700',
}

const STATUS_COLOR: Record<string, string> = {
  paid: 'bg-green-100 text-green-700',
  pending: 'bg-yellow-100 text-yellow-700',
  failed: 'bg-red-100 text-red-700',
}

type NewJob = {
  company_name: string; contact_person: string; contact_phone: string; role: string; city: string;
  salary_min: string; salary_max: string; openings: string; description: string; requirements: string;
}

const EMPTY_JOB: NewJob = {
  company_name: '', contact_person: '', contact_phone: '', role: '', city: '',
  salary_min: '', salary_max: '', openings: '1', description: '', requirements: '',
}

export default function AdminDashboard({ candidates, jobs, stats }: Props) {
  const [tab, setTab] = useState<'candidates' | 'jobs'>('candidates')
  const [search, setSearch] = useState('')
  const [showJobForm, setShowJobForm] = useState(false)
  const [newJob, setNewJob] = useState<NewJob>(EMPTY_JOB)
  const [saving, setSaving] = useState(false)
  const [jobMsg, setJobMsg] = useState('')

  const filtered = candidates.filter((c) =>
    [c.name, c.phone, c.city, c.plan].join(' ').toLowerCase().includes(search.toLowerCase())
  )

  async function handleLogout() {
    await fetch('/api/admin/login', { method: 'DELETE' })
    window.location.href = '/admin/login'
  }

  async function saveJob(e: React.FormEvent) {
    e.preventDefault()
    setSaving(true)
    setJobMsg('')
    try {
      const res = await fetch('/api/admin/jobs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newJob),
      })
      if (res.ok) {
        setJobMsg('Job posted successfully!')
        setNewJob(EMPTY_JOB)
        setShowJobForm(false)
        window.location.reload()
      } else {
        setJobMsg('Failed to save. Try again.')
      }
    } finally {
      setSaving(false)
    }
  }

  const wa = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '919876543210'

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top bar */}
      <header className="border-b border-gray-200 bg-white px-4 py-3">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <div>
            <span className="text-lg font-bold text-indigo-600">Kaam</span>
            <span className="text-lg font-bold text-gray-900">Seva</span>
            <span className="ml-2 text-sm text-gray-400">Admin</span>
          </div>
          <button onClick={handleLogout} className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-red-600">
            <LogOut className="h-4 w-4" /> Logout
          </button>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-4 py-8">
        {/* Stats */}
        <div className="mb-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {[
            { icon: Users, label: 'Total Registered', value: stats.total, color: 'text-blue-600' },
            { icon: CheckCircle2, label: 'Paid Candidates', value: stats.paid, color: 'text-green-600' },
            { icon: Clock, label: 'Pending Payment', value: stats.pending, color: 'text-yellow-600' },
            { icon: IndianRupee, label: 'Total Revenue', value: `₹${stats.revenue.toLocaleString('en-IN')}`, color: 'text-indigo-600' },
          ].map(({ icon: Icon, label, value, color }) => (
            <div key={label} className="card">
              <div className={`mb-2 ${color}`}><Icon className="h-5 w-5" /></div>
              <div className="text-2xl font-bold">{value}</div>
              <div className="text-xs text-gray-500">{label}</div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="mb-5 flex gap-1 rounded-xl bg-gray-100 p-1 w-fit">
          {(['candidates', 'jobs'] as const).map((t) => (
            <button key={t} onClick={() => setTab(t)}
              className={`rounded-lg px-4 py-2 text-sm font-medium transition ${tab === t ? 'bg-white shadow-sm text-gray-900' : 'text-gray-500 hover:text-gray-700'}`}>
              {t === 'candidates' ? <><Users className="inline h-4 w-4 mr-1" />Candidates</> : <><Briefcase className="inline h-4 w-4 mr-1" />Jobs</>}
            </button>
          ))}
        </div>

        {/* CANDIDATES TAB */}
        {tab === 'candidates' && (
          <div>
            <div className="mb-4 flex items-center gap-3">
              <input className="input-field max-w-sm" placeholder="Search by name, phone, city..."
                value={search} onChange={(e) => setSearch(e.target.value)} />
              <span className="text-sm text-gray-500">{filtered.length} results</span>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-gray-200 bg-white shadow-sm">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-100 bg-gray-50 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">
                    <th className="px-4 py-3">Candidate</th>
                    <th className="px-4 py-3">Location</th>
                    <th className="px-4 py-3">Job Types</th>
                    <th className="px-4 py-3">Plan</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3">Bond</th>
                    <th className="px-4 py-3">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((c) => (
                    <tr key={c.id} className="border-b border-gray-50 hover:bg-gray-50">
                      <td className="px-4 py-3">
                        <div className="font-medium">{c.name}</div>
                        <div className="text-xs text-gray-400">{c.phone}</div>
                        <div className="text-xs text-gray-400">{new Date(c.created_at).toLocaleDateString('en-IN')}</div>
                      </td>
                      <td className="px-4 py-3 text-gray-600">{c.city}</td>
                      <td className="px-4 py-3">
                        <div className="flex flex-wrap gap-1">
                          {c.job_types?.slice(0, 2).map((t) => (
                            <span key={t} className="rounded-full bg-gray-100 px-2 py-0.5 text-xs text-gray-600">{t}</span>
                          ))}
                          {(c.job_types?.length || 0) > 2 && (
                            <span className="text-xs text-gray-400">+{(c.job_types?.length || 0) - 2}</span>
                          )}
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        {c.plan && (
                          <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${PLAN_COLOR[c.plan] || 'bg-gray-100 text-gray-700'}`}>
                            {c.plan}
                          </span>
                        )}
                      </td>
                      <td className="px-4 py-3">
                        <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${STATUS_COLOR[c.payment_status] || ''}`}>
                          {c.payment_status}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-xs text-gray-500">{c.bond_number || '—'}</td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <a href={`https://wa.me/${c.phone.replace(/^0/, '91')}?text=Hi%20${encodeURIComponent(c.name)}%2C%20calling%20from%20KaamSeva%20regarding%20your%20job%20placement.`}
                            target="_blank" rel="noopener noreferrer"
                            className="rounded-lg bg-green-100 p-1.5 text-green-700 hover:bg-green-200" title="WhatsApp">
                            <MessageCircle className="h-4 w-4" />
                          </a>
                          {c.bond_number && (
                            <Link href={`/bond/${c.id}`} target="_blank"
                              className="rounded-lg bg-indigo-100 p-1.5 text-indigo-700 hover:bg-indigo-200 text-xs font-medium px-2 py-1">
                              Bond
                            </Link>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                  {filtered.length === 0 && (
                    <tr>
                      <td colSpan={7} className="px-4 py-10 text-center text-gray-400">No candidates found.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* JOBS TAB */}
        {tab === 'jobs' && (
          <div>
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-semibold text-gray-900">Job Listings ({jobs.length})</h2>
              <button onClick={() => setShowJobForm(true)} className="btn-primary text-sm py-2">
                <Plus className="h-4 w-4" /> Add Job
              </button>
            </div>

            {jobMsg && <div className="mb-4 rounded-lg bg-green-50 p-3 text-sm text-green-700">{jobMsg}</div>}

            {/* Add job form */}
            {showJobForm && (
              <div className="card mb-6 border-indigo-200">
                <div className="mb-4 flex items-center justify-between">
                  <h3 className="font-semibold">Add New Job Listing</h3>
                  <button onClick={() => setShowJobForm(false)}><X className="h-5 w-5 text-gray-400 hover:text-gray-700" /></button>
                </div>
                <form onSubmit={saveJob} className="grid gap-4 sm:grid-cols-2">
                  {[
                    { key: 'company_name', label: 'Company Name', required: true },
                    { key: 'role', label: 'Job Role', required: true },
                    { key: 'city', label: 'City', required: true },
                    { key: 'contact_person', label: 'Contact Person' },
                    { key: 'contact_phone', label: 'Contact Phone' },
                    { key: 'openings', label: 'No. of Openings', type: 'number' },
                    { key: 'salary_min', label: 'Min Salary (₹)', type: 'number' },
                    { key: 'salary_max', label: 'Max Salary (₹)', type: 'number' },
                  ].map(({ key, label, required, type }) => (
                    <div key={key}>
                      <label className="mb-1 block text-sm font-medium">{label}{required && ' *'}</label>
                      <input type={type || 'text'} className="input-field" required={required}
                        value={newJob[key as keyof NewJob]}
                        onChange={(e) => setNewJob((prev) => ({ ...prev, [key]: e.target.value }))} />
                    </div>
                  ))}
                  <div className="sm:col-span-2">
                    <label className="mb-1 block text-sm font-medium">Job Description</label>
                    <textarea className="input-field min-h-[80px] resize-none" rows={3}
                      value={newJob.description} onChange={(e) => setNewJob((prev) => ({ ...prev, description: e.target.value }))} />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="mb-1 block text-sm font-medium">Requirements</label>
                    <input className="input-field" value={newJob.requirements}
                      onChange={(e) => setNewJob((prev) => ({ ...prev, requirements: e.target.value }))} />
                  </div>
                  <div className="sm:col-span-2 flex gap-3">
                    <button type="submit" disabled={saving} className="btn-primary">
                      {saving ? <><Loader2 className="h-4 w-4 animate-spin" /> Saving...</> : 'Post Job'}
                    </button>
                    <button type="button" onClick={() => setShowJobForm(false)} className="btn-secondary">Cancel</button>
                  </div>
                </form>
              </div>
            )}

            <div className="space-y-3">
              {jobs.map((job) => (
                <div key={job.id} className={`card border ${job.is_active ? 'border-gray-100' : 'border-gray-100 opacity-60'}`}>
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <h3 className="font-bold">{job.role} — {job.company_name}</h3>
                      <p className="text-sm text-gray-500">{job.city} · {job.openings} opening{job.openings !== 1 ? 's' : ''}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      {job.contact_phone && (
                        <a href={`https://wa.me/${job.contact_phone.replace(/^0/, '91')}`} target="_blank" rel="noopener noreferrer"
                          className="rounded-lg bg-green-100 p-1.5 text-green-700 hover:bg-green-200">
                          <MessageCircle className="h-4 w-4" />
                        </a>
                      )}
                      <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${job.is_active ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                        {job.is_active ? 'Active' : 'Closed'}
                      </span>
                    </div>
                  </div>
                  {job.description && <p className="mt-2 text-sm text-gray-600 line-clamp-1">{job.description}</p>}
                </div>
              ))}
              {jobs.length === 0 && (
                <div className="card py-10 text-center text-gray-400">
                  <Briefcase className="mx-auto mb-3 h-10 w-10 text-gray-200" />
                  No job listings yet. Add your first one.
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

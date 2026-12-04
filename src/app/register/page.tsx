'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, Loader2, CheckCircle2 } from 'lucide-react'

const JOB_TYPES = [
  'Security Guard', 'Factory Worker', 'Packing / Warehouse', 'Driver',
  'Housekeeping', 'Construction Labour', 'Helper / Assistant', 'Other',
]

const EDUCATION_OPTIONS = [
  { value: '8th', label: '8th Pass' },
  { value: '10th', label: '10th Pass (Matriculation)' },
  { value: '12th', label: '12th Pass (Intermediate)' },
  { value: 'graduate', label: 'Graduate' },
  { value: 'other', label: 'Other' },
]

const EXPERIENCE_OPTIONS = [
  { value: 'fresher', label: 'Fresher (No Experience)' },
  { value: '1-2yr', label: '1–2 Years' },
  { value: '2-5yr', label: '2–5 Years' },
  { value: '5+yr', label: '5+ Years' },
]

type FormData = {
  name: string
  age: string
  phone: string
  email: string
  city: string
  education: string
  experience: string
  job_types: string[]
  skills: string
}

const INITIAL: FormData = {
  name: '', age: '', phone: '', email: '', city: '',
  education: '', experience: '', job_types: [], skills: '',
}

export default function RegisterPage() {
  const router = useRouter()
  const [form, setForm] = useState<FormData>(INITIAL)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  function set(field: keyof FormData, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  function toggleJobType(type: string) {
    setForm((prev) => ({
      ...prev,
      job_types: prev.job_types.includes(type)
        ? prev.job_types.filter((t) => t !== type)
        : [...prev.job_types, type],
    }))
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')

    if (!form.name.trim() || !form.phone.trim() || !form.city.trim()) {
      setError('Please fill in all required fields.')
      return
    }
    if (!/^[6-9]\d{9}$/.test(form.phone)) {
      setError('Enter a valid 10-digit Indian mobile number.')
      return
    }
    if (form.job_types.length === 0) {
      setError('Please select at least one job type.')
      return
    }

    setLoading(true)
    try {
      const res = await fetch('/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Registration failed')
      router.push(`/payment?id=${data.id}`)
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-10">
      <div className="mx-auto max-w-xl">
        {/* Back */}
        <Link href="/" className="mb-6 flex items-center gap-1 text-sm text-gray-500 hover:text-gray-800">
          <ArrowLeft className="h-4 w-4" /> Back to home
        </Link>

        {/* Header */}
        <div className="mb-8 text-center">
          <Link href="/" className="mb-2 inline-block">
            <span className="text-xl font-bold text-indigo-600">Kaam</span>
            <span className="text-xl font-bold text-gray-900">Seva</span>
          </Link>
          <h1 className="text-2xl font-bold">Create Your Profile</h1>
          <p className="mt-1 text-sm text-gray-500">Fill in your details to get started — takes 3 minutes</p>
        </div>

        <form onSubmit={handleSubmit} className="card space-y-5">
          {/* Name + Age */}
          <div className="grid grid-cols-3 gap-4">
            <div className="col-span-2">
              <label className="mb-1.5 block text-sm font-medium">Full Name <span className="text-red-500">*</span></label>
              <input className="input-field" placeholder="e.g. Ramesh Kumar" value={form.name}
                onChange={(e) => set('name', e.target.value)} required />
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium">Age</label>
              <input className="input-field" type="number" placeholder="25" min={18} max={60}
                value={form.age} onChange={(e) => set('age', e.target.value)} />
            </div>
          </div>

          {/* Phone + Email */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-sm font-medium">Mobile Number <span className="text-red-500">*</span></label>
              <input className="input-field" type="tel" placeholder="9876543210" maxLength={10}
                value={form.phone} onChange={(e) => set('phone', e.target.value.replace(/\D/g, ''))} required />
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium">Email <span className="text-gray-400 text-xs">(optional)</span></label>
              <input className="input-field" type="email" placeholder="you@example.com"
                value={form.email} onChange={(e) => set('email', e.target.value)} />
            </div>
          </div>

          {/* City */}
          <div>
            <label className="mb-1.5 block text-sm font-medium">Your City <span className="text-red-500">*</span></label>
            <input className="input-field" placeholder="e.g. Mumbai, Delhi, Pune" value={form.city}
              onChange={(e) => set('city', e.target.value)} required />
          </div>

          {/* Education */}
          <div>
            <label className="mb-1.5 block text-sm font-medium">Education</label>
            <select className="input-field bg-white" value={form.education}
              onChange={(e) => set('education', e.target.value)}>
              <option value="">Select education level</option>
              {EDUCATION_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>
          </div>

          {/* Experience */}
          <div>
            <label className="mb-1.5 block text-sm font-medium">Work Experience</label>
            <select className="input-field bg-white" value={form.experience}
              onChange={(e) => set('experience', e.target.value)}>
              <option value="">Select experience</option>
              {EXPERIENCE_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>
          </div>

          {/* Job Types */}
          <div>
            <label className="mb-2 block text-sm font-medium">
              Preferred Job Type <span className="text-red-500">*</span>{' '}
              <span className="text-gray-400 text-xs">(select all that apply)</span>
            </label>
            <div className="flex flex-wrap gap-2">
              {JOB_TYPES.map((type) => {
                const selected = form.job_types.includes(type)
                return (
                  <button key={type} type="button"
                    onClick={() => toggleJobType(type)}
                    className={`flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm font-medium transition ${
                      selected
                        ? 'border-indigo-500 bg-indigo-50 text-indigo-700'
                        : 'border-gray-200 bg-white text-gray-600 hover:border-gray-300'
                    }`}>
                    {selected && <CheckCircle2 className="h-3.5 w-3.5 text-indigo-500" />}
                    {type}
                  </button>
                )
              })}
            </div>
          </div>

          {/* Skills */}
          <div>
            <label className="mb-1.5 block text-sm font-medium">
              Any Skills or Certifications <span className="text-gray-400 text-xs">(optional)</span>
            </label>
            <textarea className="input-field min-h-[80px] resize-none" rows={2}
              placeholder="e.g. G4S trained, Forklift operator, 2-wheeler licence, Basic computer"
              value={form.skills} onChange={(e) => set('skills', e.target.value)} />
          </div>

          {error && (
            <div className="rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</div>
          )}

          <button type="submit" disabled={loading} className="btn-primary w-full py-3.5 text-base">
            {loading ? <><Loader2 className="h-5 w-5 animate-spin" /> Saving...</> : 'Continue to Payment →'}
          </button>

          <p className="text-center text-xs text-gray-400">
            Your information is kept private and secure. We never share your details without your permission.
          </p>
        </form>
      </div>
    </div>
  )
}

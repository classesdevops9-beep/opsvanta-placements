'use client'

import { useEffect, useState, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { CheckCircle2, Loader2, Printer, MessageCircle } from 'lucide-react'
import type { Candidate } from '@/lib/supabase'

function SuccessContent() {
  const params = useSearchParams()
  const candidateId = params.get('id')
  const [candidate, setCandidate] = useState<Candidate | null>(null)
  const [loading, setLoading] = useState(true)
  const wa = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '919876543210'

  useEffect(() => {
    if (!candidateId) return
    fetch(`/api/admin/candidates?id=${candidateId}`)
      .then((r) => r.json())
      .then((d) => { if (d.candidate) setCandidate(d.candidate) })
      .finally(() => setLoading(false))
  }, [candidateId])

  if (loading) return (
    <div className="flex min-h-screen items-center justify-center">
      <Loader2 className="h-8 w-8 animate-spin text-indigo-600" />
    </div>
  )

  if (!candidate) return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 px-4 text-center">
      <p className="text-gray-500">Could not load registration details.</p>
      <Link href="/" className="btn-primary">Go Home</Link>
    </div>
  )

  const bondDate = new Date(candidate.bond_issued_at || candidate.created_at)
  const bondExpiry = new Date(bondDate)
  bondExpiry.setFullYear(bondExpiry.getFullYear() + 1)

  const planLabel: Record<string, string> = {
    basic: 'Basic Plan',
    bond: '1-Year Placement Bond',
    priority: 'Priority Plan',
  }
  const amountRs = Math.round(candidate.amount_paid / 100)

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-10">
      <div className="mx-auto max-w-xl">
        {/* Success header */}
        <div className="mb-6 text-center no-print">
          <div className="mb-3 flex justify-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
              <CheckCircle2 className="h-9 w-9 text-green-600" />
            </div>
          </div>
          <h1 className="text-2xl font-bold text-gray-900">Payment Successful!</h1>
          <p className="mt-1 text-sm text-gray-500">Your placement bond has been issued. Our HR team will contact you within 48 hours.</p>
        </div>

        {/* Bond certificate */}
        <div className="card border-2 border-indigo-200" id="bond-certificate">
          {/* Bond header */}
          <div className="mb-6 border-b border-dashed border-indigo-200 pb-4 text-center">
            <div className="mb-1">
              <span className="text-2xl font-extrabold text-indigo-600">Opsvanta</span>
              <span className="text-2xl font-extrabold text-gray-900"> Placements</span>
            </div>
            <div className="text-sm font-semibold uppercase tracking-widest text-gray-500">Job Placement Bond</div>
          </div>

          {/* Bond details */}
          <div className="mb-5 space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-500">Bond Number</span>
              <span className="font-bold text-indigo-700">{candidate.bond_number || '—'}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Candidate Name</span>
              <span className="font-semibold">{candidate.name}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Mobile</span>
              <span className="font-semibold">{candidate.phone}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">City</span>
              <span className="font-semibold">{candidate.city}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Job Types</span>
              <span className="text-right font-semibold">{candidate.job_types?.join(', ') || '—'}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Plan</span>
              <span className="font-semibold">{planLabel[candidate.plan || ''] || candidate.plan}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Amount Paid</span>
              <span className="font-bold text-green-700">₹{amountRs}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Issue Date</span>
              <span className="font-semibold">{bondDate.toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
            </div>
            {candidate.plan !== 'basic' && (
              <div className="flex justify-between">
                <span className="text-gray-500">Valid Until</span>
                <span className="font-bold text-indigo-700">{bondExpiry.toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
              </div>
            )}
          </div>

          {/* Terms */}
          {candidate.plan !== 'basic' && (
            <div className="rounded-xl bg-indigo-50 p-4 text-xs text-gray-600">
              <p className="mb-1 font-semibold text-indigo-700">Bond Terms & Guarantee</p>
              <p>Opsvanta Placements guarantees to place <strong>{candidate.name}</strong> in a suitable job matching their profile within <strong>12 months</strong> from the date of this bond. In case placement is not achieved within the bond period, the candidate is entitled to a full refund of the plan amount.</p>
            </div>
          )}

          {/* Signature */}
          <div className="mt-6 flex justify-between border-t border-dashed border-gray-200 pt-4 text-xs text-gray-400">
            <div>
              <div className="mb-1 h-8 border-b border-gray-300 w-28"></div>
              Candidate Signature
            </div>
            <div className="text-right">
              <div className="mb-1 h-8 border-b border-gray-300 w-28 ml-auto"></div>
              Opsvanta HR
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="mt-6 flex flex-col gap-3 no-print">
          <button onClick={() => window.print()} className="btn-secondary w-full">
            <Printer className="h-4 w-4" /> Print / Save as PDF
          </button>
          <a href={`https://wa.me/${wa}?text=Hi%20Opsvanta%20Placements%2C%20I%20just%20registered.%20My%20bond%20number%20is%20${candidate.bond_number || ''}%20and%20I%20need%20a%20job%20in%20${candidate.city}.`}
            target="_blank" rel="noopener noreferrer" className="btn-primary w-full bg-green-600 hover:bg-green-700">
            <MessageCircle className="h-4 w-4" /> Share on WhatsApp
          </a>
          <Link href="/jobs" className="text-center text-sm text-indigo-600 hover:underline">
            Browse open jobs while we find yours →
          </Link>
        </div>
      </div>
    </div>
  )
}

export default function SuccessPage() {
  return (
    <Suspense fallback={<div className="flex min-h-screen items-center justify-center"><Loader2 className="h-8 w-8 animate-spin text-indigo-600" /></div>}>
      <SuccessContent />
    </Suspense>
  )
}

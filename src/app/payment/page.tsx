'use client'

import { useEffect, useState, Suspense } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { CheckCircle2, Loader2, ArrowLeft, ShieldCheck } from 'lucide-react'

declare global {
  interface Window {
    Razorpay: new (options: RazorpayOptions) => { open(): void }
  }
}

type RazorpayOptions = {
  key: string
  amount: number
  currency: string
  name: string
  description: string
  order_id: string
  handler: (response: RazorpayResponse) => void
  prefill: { name: string; contact: string; email?: string }
  theme: { color: string }
  modal?: { ondismiss: () => void }
}

type RazorpayResponse = {
  razorpay_payment_id: string
  razorpay_order_id: string
  razorpay_signature: string
}

const PLANS = [
  {
    id: 'basic',
    name: 'Basic',
    price: 499,
    display: '₹499',
    desc: 'Profile listing + WhatsApp job alerts',
    features: ['Profile on KaamSeva platform', 'WhatsApp job alerts', 'Access to job board'],
    bond: false,
  },
  {
    id: 'bond',
    name: '1-Year Bond',
    price: 1499,
    display: '₹1,499',
    desc: '1-year placement guarantee + dedicated HR',
    features: ['Everything in Basic', '1-year placement guarantee bond', 'Dedicated HR follow-up calls', 'Bond certificate (PDF)'],
    bond: true,
    popular: true,
  },
  {
    id: 'priority',
    name: 'Priority',
    price: 2999,
    display: '₹2,999',
    desc: 'Priority placement within 7 days',
    features: ['Everything in Bond plan', '3 curated job options', 'Placement within 7 days', 'Direct phone support'],
    bond: true,
  },
]

function PaymentContent() {
  const router = useRouter()
  const params = useSearchParams()
  const candidateId = params.get('id')

  const [candidate, setCandidate] = useState<{ name: string; phone: string; email?: string } | null>(null)
  const [selected, setSelected] = useState('bond')
  const [paying, setPaying] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!candidateId) { router.push('/register'); return }
    fetch(`/api/admin/candidates?id=${candidateId}`)
      .then((r) => r.json())
      .then((d) => { if (d.candidate) setCandidate(d.candidate) })
      .catch(() => {})
  }, [candidateId, router])

  useEffect(() => {
    const script = document.createElement('script')
    script.src = 'https://checkout.razorpay.com/v1/checkout.js'
    script.async = true
    document.body.appendChild(script)
    return () => { document.body.removeChild(script) }
  }, [])

  async function handlePay() {
    if (!candidateId) return
    setError('')
    setPaying(true)

    const plan = PLANS.find((p) => p.id === selected)!

    try {
      const orderRes = await fetch('/api/payment/create-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ candidateId, plan: selected, amount: plan.price }),
      })
      const orderData = await orderRes.json()
      if (!orderRes.ok) throw new Error(orderData.error)

      const rzpOptions: RazorpayOptions = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID!,
        amount: orderData.amount,
        currency: 'INR',
        name: 'KaamSeva',
        description: `${plan.name} Plan — Job Placement`,
        order_id: orderData.id,
        prefill: {
          name: candidate?.name || '',
          contact: candidate?.phone || '',
          email: candidate?.email,
        },
        theme: { color: '#4f46e5' },
        handler: async (response: RazorpayResponse) => {
          const verRes = await fetch('/api/payment/verify', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ ...response, candidateId, plan: selected }),
          })
          const verData = await verRes.json()
          if (verData.success) {
            router.push(`/payment/success?id=${candidateId}`)
          } else {
            setError('Payment verification failed. Please contact support.')
            setPaying(false)
          }
        },
        modal: { ondismiss: () => setPaying(false) },
      }

      const rzp = new window.Razorpay(rzpOptions)
      rzp.open()
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Payment failed. Please try again.')
      setPaying(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-10">
      <div className="mx-auto max-w-2xl">
        <Link href="/register" className="mb-6 flex items-center gap-1 text-sm text-gray-500 hover:text-gray-800">
          <ArrowLeft className="h-4 w-4" /> Back
        </Link>

        <div className="mb-8 text-center">
          <Link href="/" className="mb-2 inline-block">
            <span className="text-xl font-bold text-indigo-600">Kaam</span>
            <span className="text-xl font-bold text-gray-900">Seva</span>
          </Link>
          <h1 className="text-2xl font-bold">Choose Your Plan</h1>
          {candidate && (
            <p className="mt-1 text-sm text-gray-500">
              Welcome, <strong>{candidate.name}</strong> — select the plan that works best for you
            </p>
          )}
        </div>

        {/* Plan cards */}
        <div className="mb-6 grid gap-4 sm:grid-cols-3">
          {PLANS.map((plan) => (
            <button key={plan.id} type="button" onClick={() => setSelected(plan.id)}
              className={`relative flex flex-col rounded-2xl border-2 p-5 text-left transition ${
                selected === plan.id ? 'border-indigo-500 bg-indigo-50' : 'border-gray-200 bg-white hover:border-gray-300'
              }`}>
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-indigo-600 px-3 py-0.5 text-xs font-semibold text-white">
                  Most Popular
                </div>
              )}
              <div className="mb-1 font-bold text-gray-900">{plan.name}</div>
              <div className="mb-3 text-2xl font-extrabold text-indigo-600">{plan.display}</div>
              <ul className="space-y-1.5">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-1.5 text-xs text-gray-600">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-green-500" />
                    {f}
                  </li>
                ))}
              </ul>
            </button>
          ))}
        </div>

        {/* Pay button */}
        <div className="card">
          <div className="mb-4 flex items-center justify-between">
            <span className="font-medium text-gray-700">
              {PLANS.find((p) => p.id === selected)?.name} Plan
            </span>
            <span className="text-xl font-bold text-indigo-600">
              {PLANS.find((p) => p.id === selected)?.display}
            </span>
          </div>

          {error && <div className="mb-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</div>}

          <button onClick={handlePay} disabled={paying}
            className="btn-primary w-full py-4 text-base">
            {paying ? <><Loader2 className="h-5 w-5 animate-spin" /> Processing...</> : 'Pay Now →'}
          </button>

          <div className="mt-3 flex items-center justify-center gap-1.5 text-xs text-gray-400">
            <ShieldCheck className="h-3.5 w-3.5 text-green-500" />
            Secure payment via Razorpay · UPI, Card, Net Banking accepted
          </div>
        </div>
      </div>
    </div>
  )
}

export default function PaymentPage() {
  return (
    <Suspense fallback={<div className="flex min-h-screen items-center justify-center"><Loader2 className="h-8 w-8 animate-spin text-indigo-600" /></div>}>
      <PaymentContent />
    </Suspense>
  )
}

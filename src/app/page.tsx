import Link from 'next/link'
import {
  ShieldCheck, Factory, Package, Car, Home, Hammer,
  Star, CheckCircle2, ArrowRight, Phone, MessageCircle,
} from 'lucide-react'

const JOB_CATEGORIES = [
  { icon: ShieldCheck, label: 'Security Guard', color: 'bg-blue-50 text-blue-600' },
  { icon: Factory, label: 'Factory Worker', color: 'bg-orange-50 text-orange-600' },
  { icon: Package, label: 'Packing / Warehouse', color: 'bg-purple-50 text-purple-600' },
  { icon: Car, label: 'Driver', color: 'bg-green-50 text-green-600' },
  { icon: Home, label: 'Housekeeping', color: 'bg-pink-50 text-pink-600' },
  { icon: Hammer, label: 'Construction Labour', color: 'bg-yellow-50 text-yellow-600' },
]

const STEPS = [
  { num: '1', title: 'Fill Your Form', desc: 'Enter your details, skills, and preferred job type. Takes 3 minutes.' },
  { num: '2', title: 'Pay & Get Bond', desc: 'Pay ₹499–₹2,999 and receive your placement bond instantly.' },
  { num: '3', title: 'Get Placed', desc: 'Our HR team calls you within 48 hours with job options near you.' },
]

const PLANS = [
  {
    name: 'Basic', price: '₹499', tag: null,
    features: ['Profile listed on platform', 'WhatsApp job alerts', 'Access to job board'],
    cta: 'Register Free', color: 'border-gray-200',
  },
  {
    name: '1-Year Bond', price: '₹1,499', tag: 'Most Popular',
    features: ['Everything in Basic', '1-year placement guarantee', 'Dedicated HR follow-up', 'Bond certificate issued'],
    cta: 'Register Free', color: 'border-indigo-500 ring-2 ring-indigo-100',
  },
  {
    name: 'Priority', price: '₹2,999', tag: null,
    features: ['Everything in Bond plan', '3 job options presented', 'Priority placement within 7 days', 'Phone support from HR'],
    cta: 'Register Free', color: 'border-gray-200',
  },
]

const STATS = [
  { value: '500+', label: 'Candidates Placed' },
  { value: '120+', label: 'Partner Companies' },
  { value: '25+', label: 'Cities Covered' },
  { value: '95%', label: 'Success Rate' },
]

export default function LandingPage() {
  const wa = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '917696887737'

  return (
    <div className="min-h-screen">
      {/* NAV */}
      <nav className="sticky top-0 z-50 border-b border-gray-100 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-xl font-bold text-indigo-600">Opsvanta</span>
            <span className="text-xl font-bold text-gray-900">Placements</span>
          </Link>
          <div className="hidden items-center gap-6 sm:flex">
            <Link href="/jobs" className="text-sm text-gray-600 hover:text-gray-900">Browse Jobs</Link>
            <Link href="/register" className="btn-primary text-sm py-2 px-4">Register Now</Link>
          </div>
          <Link href="/register" className="btn-primary text-sm py-2 px-4 sm:hidden">Register</Link>
        </div>
      </nav>

      {/* HERO */}
      <section className="bg-gradient-to-br from-indigo-600 to-indigo-800 px-4 py-20 text-white">
        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-sm font-medium">
            <Star className="h-4 w-4 fill-yellow-300 text-yellow-300" />
            1-Year Placement Guarantee
          </div>
          <h1 className="mb-4 text-4xl font-bold leading-tight sm:text-5xl">
            Get Placed.<br className="sm:hidden" /> Guaranteed.
          </h1>
          <p className="mb-8 text-lg text-indigo-200 sm:text-xl">
            Security guard, factory, packing, driver jobs across India.
            <br className="hidden sm:block" />
            Register today and get placed in 48 hours — or your money back.
          </p>
          <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <Link href="/register" className="w-full rounded-xl bg-white px-8 py-4 text-center text-base font-bold text-indigo-700 shadow-lg transition hover:bg-indigo-50 sm:w-auto">
              Register Now — Free Form
            </Link>
            <Link href="/jobs" className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/30 px-8 py-4 text-base font-semibold text-white transition hover:bg-white/10 sm:w-auto">
              Browse Open Jobs <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="border-b border-gray-100 bg-indigo-50 px-4 py-8">
        <div className="mx-auto grid max-w-4xl grid-cols-2 gap-6 sm:grid-cols-4">
          {STATS.map((s) => (
            <div key={s.label} className="text-center">
              <div className="text-3xl font-bold text-indigo-700">{s.value}</div>
              <div className="mt-1 text-sm text-gray-600">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* JOB CATEGORIES */}
      <section className="px-4 py-16">
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-2 text-center text-2xl font-bold sm:text-3xl">Jobs We Place People In</h2>
          <p className="mb-10 text-center text-gray-500">We work directly with companies and factories across India</p>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {JOB_CATEGORIES.map(({ icon: Icon, label, color }) => (
              <div key={label} className="flex flex-col items-center gap-3 rounded-2xl border border-gray-100 p-5 text-center shadow-sm transition hover:shadow-md">
                <div className={`rounded-xl p-3 ${color}`}>
                  <Icon className="h-7 w-7" />
                </div>
                <span className="text-sm font-medium text-gray-700">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="bg-gray-50 px-4 py-16">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-2 text-center text-2xl font-bold sm:text-3xl">How It Works</h2>
          <p className="mb-12 text-center text-gray-500">Simple 3-step process to get your job</p>
          <div className="grid gap-8 sm:grid-cols-3">
            {STEPS.map((s) => (
              <div key={s.num} className="relative flex flex-col items-center text-center">
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-indigo-600 text-xl font-bold text-white shadow-lg">
                  {s.num}
                </div>
                <h3 className="mb-2 text-lg font-semibold">{s.title}</h3>
                <p className="text-sm text-gray-500">{s.desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link href="/register" className="btn-primary">
              Start Your Registration <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section className="px-4 py-16" id="pricing">
        <div className="mx-auto max-w-5xl">
          <h2 className="mb-2 text-center text-2xl font-bold sm:text-3xl">Simple, Honest Pricing</h2>
          <p className="mb-12 text-center text-gray-500">Pay once. We work for you for a whole year.</p>
          <div className="grid gap-6 sm:grid-cols-3">
            {PLANS.map((p) => (
              <div key={p.name} className={`relative flex flex-col rounded-2xl border p-6 ${p.color}`}>
                {p.tag && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-indigo-600 px-4 py-1 text-xs font-semibold text-white">
                    {p.tag}
                  </div>
                )}
                <div className="mb-1 text-lg font-bold">{p.name}</div>
                <div className="mb-5 text-3xl font-extrabold text-indigo-600">{p.price}</div>
                <ul className="mb-6 flex-1 space-y-2">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm text-gray-600">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-green-500" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Link href="/register" className={`block rounded-lg px-5 py-3 text-center text-sm font-semibold transition ${p.tag ? 'bg-indigo-600 text-white hover:bg-indigo-700' : 'border border-indigo-200 text-indigo-700 hover:bg-indigo-50'}`}>
                  {p.cta}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EMPLOYER CTA */}
      <section className="bg-indigo-600 px-4 py-14">
        <div className="mx-auto max-w-3xl text-center text-white">
          <h2 className="mb-3 text-2xl font-bold sm:text-3xl">Are You a Company or Factory?</h2>
          <p className="mb-6 text-indigo-200">Post your job requirements and we will send you qualified, verified candidates within 48 hours. No upfront cost.</p>
          <a href={`https://wa.me/${wa}?text=Hi%20Opsvanta%20Placements%2C%20I%20want%20to%20post%20jobs%20for%20my%20company`} target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-green-500 px-8 py-4 font-bold text-white shadow-lg transition hover:bg-green-600">
            <MessageCircle className="h-5 w-5" /> Post Jobs via WhatsApp
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-gray-100 bg-white px-4 py-10">
        <div className="mx-auto max-w-6xl">
          <div className="mb-6 flex flex-col items-center gap-4 sm:flex-row sm:justify-between">
            <div>
              <span className="text-lg font-bold text-indigo-600">Opsvanta</span>
              <span className="text-lg font-bold text-gray-900"> Placements</span>
              <p className="mt-1 text-sm text-gray-500">Job placement you can trust.</p>
            </div>
            <div className="flex items-center gap-6 text-sm text-gray-500">
              <Link href="/jobs" className="hover:text-gray-900">Browse Jobs</Link>
              <Link href="/register" className="hover:text-gray-900">Register</Link>
              <a href={`https://wa.me/${wa}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-green-600 hover:text-green-700">
                <Phone className="h-4 w-4" /> WhatsApp
              </a>
            </div>
          </div>
          <p className="text-center text-xs text-gray-400">
            © {new Date().getFullYear()} Opsvanta Placements. All rights reserved.
          </p>
        </div>
      </footer>

      {/* WHATSAPP FLOAT BUTTON */}
      <a href={`https://wa.me/${wa}?text=Hi%20Opsvanta%20Placements%2C%20I%20want%20to%20find%20a%20job`} target="_blank" rel="noopener noreferrer"
        className="fixed bottom-6 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-green-500 shadow-xl transition hover:bg-green-600 hover:scale-105"
        aria-label="Chat on WhatsApp">
        <MessageCircle className="h-7 w-7 text-white" />
      </a>
    </div>
  )
}

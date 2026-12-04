export const dynamic = 'force-dynamic'

import { supabaseAdmin } from '@/lib/supabase'
import { notFound } from 'next/navigation'

export default async function BondPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params

  const { data: candidate } = await supabaseAdmin
    .from('candidates')
    .select('*')
    .eq('id', id)
    .single()

  if (!candidate || candidate.payment_status !== 'paid') notFound()

  const bondDate = new Date(candidate.bond_issued_at || candidate.created_at)
  const bondExpiry = new Date(bondDate)
  bondExpiry.setFullYear(bondExpiry.getFullYear() + 1)

  const planLabel: Record<string, string> = {
    basic: 'Basic Plan',
    bond: '1-Year Placement Bond',
    priority: 'Priority Plan',
  }

  return (
    <html>
      <head>
        <meta charSet="utf-8" />
        <title>Opsvanta Placements Bond — {candidate.bond_number}</title>
        <style>{`
          body { font-family: Arial, sans-serif; margin: 0; padding: 2rem; background: #f8f8f8; color: #111; }
          .bond { max-width: 680px; margin: 0 auto; background: white; border: 2px solid #4f46e5; border-radius: 16px; padding: 2rem; }
          .header { text-align: center; border-bottom: 2px dashed #c7d2fe; padding-bottom: 1.5rem; margin-bottom: 1.5rem; }
          .logo-k { color: #4f46e5; font-size: 28px; font-weight: 900; }
          .logo-s { color: #111; font-size: 28px; font-weight: 900; }
          .bond-title { font-size: 12px; letter-spacing: 0.15em; text-transform: uppercase; color: #6b7280; margin-top: 4px; }
          .row { display: flex; justify-content: space-between; padding: 8px 0; border-bottom: 1px solid #f3f4f6; font-size: 14px; }
          .label { color: #6b7280; }
          .value { font-weight: 600; }
          .bond-num { color: #4f46e5; font-size: 18px; font-weight: 700; }
          .terms { background: #eef2ff; border-radius: 10px; padding: 1rem; margin-top: 1.5rem; font-size: 13px; color: #374151; }
          .terms h3 { color: #4f46e5; margin: 0 0 8px; font-size: 14px; }
          .sigs { display: flex; justify-content: space-between; margin-top: 2rem; padding-top: 1rem; border-top: 1px dashed #d1d5db; font-size: 12px; color: #9ca3af; }
          .sig-line { border-bottom: 1px solid #d1d5db; width: 120px; height: 32px; margin-bottom: 4px; }
          @media print { body { background: white; } .no-print { display: none; } }
        `}</style>
      </head>
      <body>
        <div className="bond">
          <div className="header">
            <div><span className="logo-k">Opsvanta</span><span className="logo-s"> Placements</span></div>
            <div className="bond-title">Job Placement Bond Certificate</div>
          </div>

          <div className="row">
            <span className="label">Bond Number</span>
            <span className="value bond-num">{candidate.bond_number}</span>
          </div>
          <div className="row">
            <span className="label">Candidate Name</span>
            <span className="value">{candidate.name}</span>
          </div>
          <div className="row">
            <span className="label">Mobile Number</span>
            <span className="value">{candidate.phone}</span>
          </div>
          <div className="row">
            <span className="label">City</span>
            <span className="value">{candidate.city}</span>
          </div>
          <div className="row">
            <span className="label">Job Types</span>
            <span className="value">{candidate.job_types?.join(', ')}</span>
          </div>
          <div className="row">
            <span className="label">Plan</span>
            <span className="value">{planLabel[candidate.plan] || candidate.plan}</span>
          </div>
          <div className="row">
            <span className="label">Amount Paid</span>
            <span className="value" style={{ color: '#16a34a' }}>₹{Math.round(candidate.amount_paid / 100)}</span>
          </div>
          <div className="row">
            <span className="label">Issue Date</span>
            <span className="value">{bondDate.toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
          </div>
          {candidate.plan !== 'basic' && (
            <div className="row">
              <span className="label">Bond Valid Until</span>
              <span className="value" style={{ color: '#4f46e5', fontWeight: 700 }}>
                {bondExpiry.toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}
              </span>
            </div>
          )}

          {candidate.plan !== 'basic' && (
            <div className="terms">
              <h3>Bond Terms & Guarantee</h3>
              <p style={{ margin: 0 }}>
                Opsvanta Placements commits to placing <strong>{candidate.name}</strong> in a suitable job position that
                matches their profile and preferences within <strong>12 months</strong> from the date of this
                bond ({bondDate.toLocaleDateString('en-IN')}). Should placement not be achieved within
                the bond validity period, the candidate is entitled to a <strong>full refund</strong> of the
                plan amount paid (₹{Math.round(candidate.amount_paid / 100)}).
              </p>
            </div>
          )}

          <div className="sigs">
            <div>
              <div className="sig-line"></div>
              Candidate Signature
            </div>
            <div style={{ textAlign: 'right' }}>
              <div className="sig-line" style={{ marginLeft: 'auto' }}></div>
              Opsvanta Authorized HR
            </div>
          </div>
        </div>

        <div className="no-print" style={{ textAlign: 'center', marginTop: '1.5rem' }}>
          <button onClick={() => window.print()} style={{ background: '#4f46e5', color: 'white', border: 'none', borderRadius: '8px', padding: '10px 24px', cursor: 'pointer', fontWeight: 600 }}>
            Print / Save as PDF
          </button>
        </div>
      </body>
    </html>
  )
}

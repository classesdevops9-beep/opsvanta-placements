import { NextRequest, NextResponse } from 'next/server'
import { createHmac } from 'crypto'
import { supabaseAdmin } from '@/lib/supabase'

function generateBondNumber(): string {
  const year = new Date().getFullYear()
  const num = Math.floor(10000 + Math.random() * 90000)
  return `OP-${year}-${num}`
}

export async function POST(req: NextRequest) {
  try {
    const {
      razorpay_payment_id,
      razorpay_order_id,
      razorpay_signature,
      candidateId,
      plan,
    } = await req.json()

    // Verify Razorpay signature
    const secret = process.env.RAZORPAY_KEY_SECRET!
    const body = `${razorpay_order_id}|${razorpay_payment_id}`
    const expectedSig = createHmac('sha256', secret).update(body).digest('hex')

    if (expectedSig !== razorpay_signature) {
      return NextResponse.json({ success: false, error: 'Invalid payment signature' }, { status: 400 })
    }

    const PLAN_AMOUNTS: Record<string, number> = {
      basic: 49900,
      bond: 149900,
      priority: 299900,
    }

    const bondNumber = generateBondNumber()

    const { error } = await supabaseAdmin
      .from('candidates')
      .update({
        plan,
        payment_status: 'paid',
        amount_paid: PLAN_AMOUNTS[plan] || 0,
        razorpay_order_id,
        razorpay_payment_id,
        bond_number: bondNumber,
        bond_issued_at: new Date().toISOString(),
      })
      .eq('id', candidateId)

    if (error) throw error

    return NextResponse.json({ success: true, bondNumber })
  } catch (err: unknown) {
    console.error('Verify payment error:', err)
    return NextResponse.json({ success: false, error: 'Payment verification failed' }, { status: 500 })
  }
}

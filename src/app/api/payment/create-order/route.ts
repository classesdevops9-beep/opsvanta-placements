import { NextRequest, NextResponse } from 'next/server'
import Razorpay from 'razorpay'

const PLAN_PRICES: Record<string, number> = {
  basic: 49900,    // ₹499 in paise
  bond: 149900,    // ₹1,499 in paise
  priority: 299900, // ₹2,999 in paise
}

export async function POST(req: NextRequest) {
  try {
    const { candidateId, plan } = await req.json()

    if (!candidateId || !plan || !PLAN_PRICES[plan]) {
      return NextResponse.json({ error: 'Invalid plan or candidate' }, { status: 400 })
    }

    const rzp = new Razorpay({
      key_id: process.env.RAZORPAY_KEY_ID || '',
      key_secret: process.env.RAZORPAY_KEY_SECRET || '',
    })

    const amount = PLAN_PRICES[plan]

    const order = await rzp.orders.create({
      amount,
      currency: 'INR',
      receipt: `ks_${candidateId.slice(0, 8)}_${Date.now()}`,
      notes: { candidateId, plan },
    })

    return NextResponse.json(order)
  } catch (err: unknown) {
    console.error('Create order error:', err)
    return NextResponse.json({ error: 'Failed to create payment order' }, { status: 500 })
  }
}

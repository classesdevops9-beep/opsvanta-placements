import { NextRequest, NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase'

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { name, age, phone, email, city, education, experience, job_types, skills } = body

    if (!name?.trim() || !phone?.trim() || !city?.trim()) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    // Check for duplicate phone
    const { data: existing } = await supabaseAdmin
      .from('candidates')
      .select('id, payment_status')
      .eq('phone', phone.trim())
      .single()

    if (existing) {
      if (existing.payment_status === 'paid') {
        return NextResponse.json({ error: 'This phone number is already registered and paid.' }, { status: 409 })
      }
      // Resume existing unpaid registration
      return NextResponse.json({ id: existing.id })
    }

    const { data, error } = await supabaseAdmin
      .from('candidates')
      .insert({
        name: name.trim(),
        age: age ? parseInt(age) : null,
        phone: phone.trim(),
        email: email?.trim() || null,
        city: city.trim(),
        education: education || null,
        experience: experience || null,
        job_types: job_types?.length ? job_types : null,
        skills: skills?.trim() || null,
        payment_status: 'pending',
      })
      .select('id')
      .single()

    if (error) throw error

    return NextResponse.json({ id: data.id })
  } catch (err: unknown) {
    console.error('Register error:', err)
    return NextResponse.json({ error: 'Registration failed. Please try again.' }, { status: 500 })
  }
}

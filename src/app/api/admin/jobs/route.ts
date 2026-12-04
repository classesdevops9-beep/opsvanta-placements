import { NextRequest, NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase'

function requireAdmin(req: NextRequest) {
  const auth = req.cookies.get('admin_auth')
  return auth?.value === 'authenticated'
}

export async function POST(req: NextRequest) {
  if (!requireAdmin(req)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const body = await req.json()
    const { company_name, role, city, contact_person, contact_phone, salary_min, salary_max, openings, description, requirements } = body

    if (!company_name?.trim() || !role?.trim() || !city?.trim()) {
      return NextResponse.json({ error: 'Company name, role, and city are required' }, { status: 400 })
    }

    const { data, error } = await supabaseAdmin
      .from('job_listings')
      .insert({
        company_name: company_name.trim(),
        role: role.trim(),
        city: city.trim(),
        contact_person: contact_person?.trim() || null,
        contact_phone: contact_phone?.trim() || null,
        salary_min: salary_min ? parseInt(salary_min) : null,
        salary_max: salary_max ? parseInt(salary_max) : null,
        openings: openings ? parseInt(openings) : 1,
        description: description?.trim() || null,
        requirements: requirements?.trim() || null,
      })
      .select()
      .single()

    if (error) throw error
    return NextResponse.json({ job: data })
  } catch (err: unknown) {
    console.error('Add job error:', err)
    return NextResponse.json({ error: 'Failed to add job listing' }, { status: 500 })
  }
}

export async function PATCH(req: NextRequest) {
  if (!requireAdmin(req)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const { id, is_active } = await req.json()
  const { error } = await supabaseAdmin
    .from('job_listings')
    .update({ is_active })
    .eq('id', id)

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json({ success: true })
}

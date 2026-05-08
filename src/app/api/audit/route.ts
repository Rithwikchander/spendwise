import { NextRequest, NextResponse } from 'next/server'
import { runAudit, AuditInput } from '@/lib/audit-engine'
import { createClient } from '@supabase/supabase-js'

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
)

export async function POST(req: NextRequest) {
  try {
    const body: AuditInput = await req.json()
    const result = runAudit(body)

    // Store audit in Supabase and get back a UUID
    const { data, error } = await supabase
      .from('audits')
      .insert({
        tools: body.tools,
        savings_monthly: result.totalMonthlySavings,
        savings_annual: result.totalAnnualSavings,
      })
      .select('id')
      .single()

    if (error) throw error

    return NextResponse.json({ ...result, id: data.id })
  } catch (err) {
    console.error(err)
    return NextResponse.json({ error: 'Audit failed' }, { status: 500 })
  }
}

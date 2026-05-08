import { NextRequest, NextResponse } from 'next/server'
import Anthropic from '@anthropic-ai/sdk'

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY })

export async function POST(req: NextRequest) {
  const { auditResult, useCase } = await req.json()

  const fallback = `Your team is spending $${auditResult.totalMonthlySpend}/month on AI tools. 
  Our audit identified $${auditResult.totalMonthlySavings}/month in potential savings — 
  $${auditResult.totalAnnualSavings} annually. The biggest opportunity is consolidating 
  overlapping tools and right-sizing plans to your actual team usage.`

  try {
    const message = await client.messages.create({
      model: 'claude-haiku-4-5-20251001',
      max_tokens: 200,
      messages: [
        {
          role: 'user',
          content: `You are a sharp, direct financial advisor writing a 2-sentence audit summary for a startup.
          
Audit data:
- Monthly AI spend: $${auditResult.totalMonthlySpend}
- Potential monthly savings: $${auditResult.totalMonthlySavings}
- Primary use case: ${useCase}
- Tools reviewed: ${auditResult.recommendations.map((r: { toolName: string }) => r.toolName).join(', ')}
- Top recommendation: ${auditResult.recommendations[0]?.recommendedAction}

Write exactly 2 sentences. Be specific about the numbers. No fluff, no greetings.`,
        },
      ],
    })

    const text = message.content[0].type === 'text' ? message.content[0].text : fallback
    return NextResponse.json({ summary: text })
  } catch (err) {
    console.error('Anthropic API error:', err)
    return NextResponse.json({ summary: fallback })
  }
}
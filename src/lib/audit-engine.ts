import { TOOLS } from './pricing-data'

export type ToolInput = {
  toolId: string
  planName: string
  seats: number
  monthlySpend: number
}

export type AuditInput = {
  tools: ToolInput[]
  teamSize: number
  primaryUseCase: 'coding' | 'writing' | 'data' | 'research' | 'mixed'
}

export type ToolRecommendation = {
  toolId: string
  toolName: string
  currentPlan: string
  currentSpend: number
  recommendedAction: string
  recommendedPlan?: string
  projectedSpend: number
  monthlySavings: number
  reason: string
}

export type AuditResult = {
  id?: string
  recommendations: ToolRecommendation[]
  totalMonthlySpend: number
  totalProjectedSpend: number
  totalMonthlySavings: number
  totalAnnualSavings: number
  isAlreadyOptimal: boolean
  needsCredex: boolean // true if savings > $500/mo
}

export function runAudit(input: AuditInput): AuditResult {
  const recommendations: ToolRecommendation[] = []

  for (const toolInput of input.tools) {
    const tool = TOOLS.find(t => t.id === toolInput.toolId)
    if (!tool) continue

    const currentPlan = tool.plans.find(p => p.name === toolInput.planName)
    if (!currentPlan) continue

    const rec = evaluateTool(toolInput, tool, input)
    recommendations.push(rec)
  }

  const totalMonthlySpend = recommendations.reduce((s, r) => s + r.currentSpend, 0)
  const totalProjectedSpend = recommendations.reduce((s, r) => s + r.projectedSpend, 0)
  const totalMonthlySavings = totalMonthlySpend - totalProjectedSpend
  const totalAnnualSavings = totalMonthlySavings * 12

  return {
    recommendations,
    totalMonthlySpend,
    totalProjectedSpend,
    totalMonthlySavings,
    totalAnnualSavings,
    isAlreadyOptimal: totalMonthlySavings < 10,
    needsCredex: totalMonthlySavings > 500,
  }
}

function evaluateTool(
  input: ToolInput,
  tool: typeof TOOLS[0],
  auditInput: AuditInput
): ToolRecommendation {
  const currentPlan = tool.plans.find(p => p.name === input.planName)!
  const currentSpend = input.monthlySpend

  // Rule 1: Team plan for very small teams is overkill
  if (input.planName === 'Team' || input.planName === 'Business') {
    const minSeats = currentPlan.minSeats ?? 2
    if (input.seats <= 2 && minSeats <= 2) {
      const individualPlan = tool.plans.find(p =>
        p.name === 'Pro' || p.name === 'Individual' || p.name === 'Plus'
      )
      if (individualPlan && individualPlan.pricePerSeat < currentPlan.pricePerSeat) {
        const projected = individualPlan.pricePerSeat * input.seats
        return {
          toolId: tool.id,
          toolName: tool.name,
          currentPlan: input.planName,
          currentSpend,
          recommendedAction: 'Downgrade plan',
          recommendedPlan: individualPlan.name,
          projectedSpend: projected,
          monthlySavings: currentSpend - projected,
          reason: `${input.planName} plan is designed for larger teams. With ${input.seats} seat(s), ${individualPlan.name} at $${individualPlan.pricePerSeat}/seat delivers the same core capability at lower cost.`,
        }
      }
    }
  }

  // Rule 2: Duplicate tools for same use case (coding)
  if (tool.category === 'coding') {
    const otherCodingTools = auditInput.tools.filter(t => {
      const otherTool = TOOLS.find(tt => tt.id === t.toolId)
      return otherTool?.category === 'coding' && t.toolId !== input.toolId && t.monthlySpend > 0
    })
    if (otherCodingTools.length > 0) {
      const projected = currentSpend * 0 // recommend dropping this one
      const otherToolName = TOOLS.find(t => t.id === otherCodingTools[0].toolId)?.name
      return {
        toolId: tool.id,
        toolName: tool.name,
        currentPlan: input.planName,
        currentSpend,
        recommendedAction: 'Consolidate — consider dropping',
        projectedSpend: projected,
        monthlySavings: currentSpend,
        reason: `You're paying for ${tool.name} and ${otherToolName} — both are AI coding assistants. Most teams consolidate to one. Evaluate which your team actually uses more and drop the other.`,
      }
    }
  }

  // Rule 3: Overpaying vs team size (e.g. Max plan for light use)
  if (input.planName === 'Max' && input.seats <= 3) {
    const proPlan = tool.plans.find(p => p.name === 'Pro')
    if (proPlan) {
      const projected = proPlan.pricePerSeat * input.seats
      return {
        toolId: tool.id,
        toolName: tool.name,
        currentPlan: input.planName,
        currentSpend,
        recommendedAction: 'Downgrade to Pro',
        recommendedPlan: 'Pro',
        projectedSpend: projected,
        monthlySavings: currentSpend - projected,
        reason: `Max plan is for power users hitting Pro limits daily. For a team of ${input.seats}, Pro plan covers typical usage at $${proPlan.pricePerSeat}/seat — upgrade individuals who genuinely hit limits rather than blanket-upgrading the team.`,
      }
    }
  }

  // Rule 4: Already on cheapest reasonable plan
  const cheapestPaidPlan = tool.plans
    .filter(p => p.pricePerSeat > 0)
    .sort((a, b) => a.pricePerSeat - b.pricePerSeat)[0]

  if (currentPlan === cheapestPaidPlan || currentPlan.pricePerSeat === 0) {
    return {
      toolId: tool.id,
      toolName: tool.name,
      currentPlan: input.planName,
      currentSpend,
      recommendedAction: 'No change needed',
      projectedSpend: currentSpend,
      monthlySavings: 0,
      reason: `You're already on the most cost-effective plan for ${tool.name} given your team size.`,
    }
  }

  // Default: spending matches plan, no obvious saving
  return {
    toolId: tool.id,
    toolName: tool.name,
    currentPlan: input.planName,
    currentSpend,
    recommendedAction: 'No change needed',
    projectedSpend: currentSpend,
    monthlySavings: 0,
    reason: `Your ${input.planName} plan appears appropriate for your team size of ${input.seats}.`,
  }
}
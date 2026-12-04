import { NextResponse } from 'next/server'
import { resolveUser, serverError } from '@/lib/auth'
import { BadGoalInput, getFocusPlan } from '@/lib/focus/goal-service'

/**
 * GET /api/focus/plan — the goal-engine read model (owner chat directive
 * 2026-12-04): every goal with its RESOLVED scope (per-chapter study state
 * merged from the same revision ledger every other surface reads) plus the
 * weakness census (due mistake cards, weak quiz chapters) and the compact
 * exam/book catalogs the Plan tab pickers use. The PURE planner turns
 * this into today's plan client-side, so "today" is the learner's day.
 */
export const dynamic = 'force-dynamic'

export async function GET(req: Request) {
  try {
    const user = await resolveUser(req)
    const plan = await getFocusPlan(user.id)
    return NextResponse.json(plan)
  } catch (err) {
    if (err instanceof BadGoalInput) {
      return NextResponse.json({ error: err.message }, { status: 400 })
    }
    return serverError(err)
  }
}

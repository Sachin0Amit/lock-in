import { NextResponse } from 'next/server'
import { badRequest, resolveUser, serverError } from '@/lib/auth'
import { BadGoalInput, applyPlan } from '@/lib/focus/goal-service'
import type { ApplyPlanRequest } from '@/lib/focus/types'

/**
 * POST /api/focus/plan/apply — accept or dismiss the planner's
 * suggestions. Accepted items become real FocusTask rows (origin
 * 'planner', re-validated exactly like a manual create); dismissed items
 * become dropped marker rows FOR THE SAME DAY so the engine stops
 * offering them today. Rescues act on the existing task (reschedule /
 * drop). One call, then the client reloads the overview.
 */
export const dynamic = 'force-dynamic'

export async function POST(req: Request) {
  try {
    const user = await resolveUser(req)
    const body = (await req.json()) as ApplyPlanRequest
    const out = await applyPlan(user.id, body)
    return NextResponse.json(out)
  } catch (err) {
    if (err instanceof BadGoalInput) return badRequest(err.message)
    return serverError(err)
  }
}

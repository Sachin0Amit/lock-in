import { NextResponse } from 'next/server'
import { badRequest, resolveUser, serverError } from '@/lib/auth'
import { BadGoalInput, createGoal, deleteGoal, updateGoal } from '@/lib/focus/goal-service'
import type { CreateGoalRequest, UpdateGoalRequest } from '@/lib/focus/types'

/**
 * /api/focus/goal — goal CRUD for the goal engine (owner chat directive
 * 2026-12-04). POST creates (exam preset or custom book bundle, optional
 * target date); PATCH updates title / target date / status; DELETE
 * removes (planner tasks survive with goalId null — SetNull).
 */
export const dynamic = 'force-dynamic'

export async function POST(req: Request) {
  try {
    const user = await resolveUser(req)
    const body = (await req.json()) as CreateGoalRequest
    const goal = await createGoal(user.id, body)
    return NextResponse.json(goal)
  } catch (err) {
    if (err instanceof BadGoalInput) return badRequest(err.message)
    return serverError(err)
  }
}

export async function PATCH(req: Request) {
  try {
    const user = await resolveUser(req)
    const body = (await req.json()) as UpdateGoalRequest
    const goal = await updateGoal(user.id, body)
    return NextResponse.json(goal)
  } catch (err) {
    if (err instanceof BadGoalInput) return badRequest(err.message)
    return serverError(err)
  }
}

export async function DELETE(req: Request) {
  try {
    const user = await resolveUser(req)
    const id = new URL(req.url).searchParams.get('id')
    if (!id) return badRequest('id is required')
    await deleteGoal(user.id, id)
    return NextResponse.json({ ok: true })
  } catch (err) {
    if (err instanceof BadGoalInput) return badRequest(err.message)
    return serverError(err)
  }
}

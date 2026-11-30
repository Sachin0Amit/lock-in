import { NextResponse } from 'next/server'
import { badRequest, resolveUser, serverError } from '@/lib/auth'
import { buildDrillPaper, buildExamPaper, BadInput } from '@/lib/practice/practice-service'

/**
 * POST /api/practice/paper — generate a deterministic practice paper.
 * Body: { presetKey, band? } for a mock exam (band = warmup|standard|
 * challenge difficulty targeting), or
 *       { drill: { focus: 'auto' | 'book' | 'library' | 'units', bookId?,
 *                  examId?, unitIdx?, count?, seed? } }
 * 'auto' drills read the study ledger server-side and target the weakest
 * chapters; 'units' drills scope lesson-precise to a registry exam's
 * chosen syllabus units (the unified Practice deck). Answers travel with
 * the paper (self-study app, same trust model as reader quizzes); the
 * SUBMIT endpoint re-grades server-side and stores the authoritative score.
 */
export async function POST(req: Request) {
  try {
    const user = await resolveUser(req)
    const body = (await req.json().catch(() => null)) as
      | {
          presetKey?: string
          seed?: number
          band?: string
          drill?: {
            focus?: string
            bookId?: string
            examId?: string
            unitIdx?: number[]
            count?: number
            seed?: number
          }
        }
      | null
    if (!body) return badRequest('JSON body required')

    if (typeof body.presetKey === 'string') {
      if (body.band !== undefined && body.band !== 'warmup' && body.band !== 'standard' && body.band !== 'challenge') {
        return badRequest('band must be warmup|standard|challenge')
      }
      const out = await buildExamPaper(undefined, body.presetKey, body.seed, body.band)
      return NextResponse.json(out)
    }
    if (body.drill && typeof body.drill === 'object') {
      const focus = body.drill.focus
      if (focus !== 'auto' && focus !== 'book' && focus !== 'library' && focus !== 'units') {
        return badRequest('drill.focus must be auto|book|library|units')
      }
      if (focus === 'units') {
        const idx = body.drill.unitIdx
        if (typeof body.drill.examId !== 'string' || !Array.isArray(idx)) {
          return badRequest('units drills need examId and unitIdx[]')
        }
        if (!idx.every((i) => Number.isInteger(i) && i >= 0 && i < 64)) {
          return badRequest('unitIdx entries must be integers 0..63')
        }
      }
      const out = await buildDrillPaper(user.id, {
        focus,
        bookId: typeof body.drill.bookId === 'string' ? body.drill.bookId : undefined,
        examId: typeof body.drill.examId === 'string' ? body.drill.examId : undefined,
        unitIdx: Array.isArray(body.drill.unitIdx) ? body.drill.unitIdx : undefined,
        count: typeof body.drill.count === 'number' ? body.drill.count : undefined,
        seed: typeof body.drill.seed === 'number' ? body.drill.seed : undefined,
      })
      return NextResponse.json(out)
    }
    return badRequest('presetKey or drill required')
  } catch (err) {
    if (err instanceof BadInput) return badRequest(err.message)
    return serverError(err)
  }
}

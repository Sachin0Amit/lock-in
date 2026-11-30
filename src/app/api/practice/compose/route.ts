import { NextResponse } from 'next/server'
import { serverError } from '@/lib/auth'
import { composeOverview } from '@/lib/practice/composer'

/**
 * GET /api/practice/compose — the Exam Composer payload: every registry
 * exam with a researched mathematics section, each syllabus unit mapped to
 * the WRITTEN library lessons (Custom Book Builder matcher — exact →
 * synonym → concept/term → partial), with per-unit question-pool counts.
 * Papers are generated through the existing /api/practice/paper endpoint
 * with a `composed:` preset key that encodes the whole spec.
 */
export const dynamic = 'force-dynamic'

export async function GET() {
  try {
    return NextResponse.json({ exams: composeOverview() })
  } catch (err) {
    return serverError(err)
  }
}

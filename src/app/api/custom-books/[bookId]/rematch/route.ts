import { NextRequest, NextResponse } from 'next/server'
import { notFound, resolveUser, serverError } from '@/lib/auth'
import { rematchCustomBook } from '@/lib/builder/books-service'

export const runtime = 'nodejs'

/**
 * GET /api/custom-books/[bookId]/rematch — re-run the book's ORIGINAL topic
 * request against the CURRENT written library (the builder's own discovery
 * matcher) and report which lessons are newly available: matched now but
 * not yet in the book. As the authoring lanes write more lessons, books
 * built earlier can grow — previously missing topics may now be covered.
 * Nothing is auto-added; the learner curates the new records.
 */
export async function GET(req: NextRequest, ctx: { params: Promise<{ bookId: string }> }) {
  try {
    const user = await resolveUser(req)
    const { bookId } = await ctx.params
    const result = await rematchCustomBook(user.id, bookId)
    if (result === null) return notFound('Custom book not found.')
    if ('status' in result) {
      return NextResponse.json({ error: result.message }, { status: result.status })
    }
    return NextResponse.json(result)
  } catch (err) {
    return serverError(err)
  }
}

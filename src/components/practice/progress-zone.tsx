'use client'

/**
 * Practice — the Progress zone of the unified surface (merges the old
 * Readiness tab with the Mock-exams tab's attempt history — the
 * 2026-11-30 consolidation directive).
 *
 * The honest headline: readiness = coverage × mastery × freshness per
 * book, all computed from the study ledger — nothing decorative,
 * unstudied chapters count as zero. Per-chapter drill-down stays;
 * exam-readiness cards are gone (the Launch Deck's census and format
 * panel carry those numbers at the moment of choice). Recent attempts
 * from every mode (papers, drills) live in one list.
 */
import { useState } from 'react'
import { ChevronRight, History, SlidersHorizontal } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { formatDuration } from './bits'
import { MetricBar, ReadinessDial } from './bits'
import { StatusBadge } from '@/components/library/bits'
import type {
  AttemptView,
  BookReadiness,
  ReadinessResponse,
} from '@/lib/practice/types'

interface Props {
  readiness: ReadinessResponse | null
  attempts: AttemptView[] | null
}

export function ProgressZone({ readiness, attempts }: Props) {
  return (
    <div className="space-y-8">
      <section
        aria-label="Library readiness"
        className="glass-card relative flex flex-wrap items-center gap-6 overflow-hidden rounded-[22px] border-0 p-5 sm:p-6"
      >
        {readiness ? (
          <>
            <ReadinessDial value={readiness.library.readiness} size={104} label="ready" />
            <div className="min-w-0 flex-1">
              <h2 className="font-reading text-lg font-bold">Whole library</h2>
              <p className="mb-3 text-sm text-muted-foreground">
                {readiness.library.chaptersTracked} of {readiness.library.chaptersTotal} chapters
                tracked in your ledger
                {typeof readiness.library.difficultyReadiness === 'number' && (
                  <>
                    {' '}·{' '}
                    <SlidersHorizontal className="inline h-3.5 w-3.5 align-[-2px]" aria-hidden />{' '}
                    difficulty-weighted{' '}
                    <span className="font-semibold tabular-nums text-foreground">
                      {readiness.library.difficultyReadiness}%
                    </span>
                  </>
                )}
              </p>
              <p className="mb-3 text-xs leading-5 text-muted-foreground">
                readiness = coverage × mastery × freshness per chapter, averaged per book —
                unstudied chapters count as zero, the number never flatters you.
              </p>
              <div className="flex flex-wrap gap-x-6 gap-y-3">
                <div className="min-w-[140px] flex-1">
                  <MetricBar label="Coverage" value={readiness.library.coverage} />
                </div>
                <div className="min-w-[140px] flex-1">
                  <MetricBar label="Mastery" value={readiness.library.mastery} />
                </div>
                <div className="min-w-[140px] flex-1">
                  <MetricBar label="Freshness" value={readiness.library.freshness} />
                </div>
              </div>
            </div>
          </>
        ) : (
          <p className="py-8 text-center text-sm text-muted-foreground">Computing your readiness…</p>
        )}
      </section>

      {/* books — compact rows, per-chapter expandable */}
      <section aria-label="Book readiness">
        <h2 className="mb-3 font-reading text-lg font-bold">Your books</h2>
        {readiness && readiness.books.length > 0 ? (
          <div className="glass-card relative overflow-hidden rounded-[22px] border-0 divide-y divide-border/60">
            {readiness.books.map((b) => (
              <BookRow key={b.bookId} b={b} />
            ))}
          </div>
        ) : (
          <p className="rounded-lg border border-dashed px-5 py-4 text-sm text-muted-foreground">
            {readiness === null ? 'Loading…' : 'No written books yet.'}
          </p>
        )}
      </section>

      {/* attempts — papers and drills in one list */}
      <section aria-label="Recent attempts">
        <h2 className="mb-3 flex items-center gap-2 font-reading text-lg font-bold">
          <History className="h-4 w-4 text-muted-foreground" aria-hidden /> Recent attempts
        </h2>
        {attempts === null ? (
          <p className="text-sm text-muted-foreground">Loading…</p>
        ) : attempts.length === 0 ? (
          <p className="rounded-lg border border-dashed px-5 py-4 text-sm text-muted-foreground">
            No practice yet — finished papers and drills appear here with honest scores.
          </p>
        ) : (
          <div className="glass-card relative overflow-hidden rounded-[22px] border-0 divide-y divide-border/60">
            {attempts.map((a) => (
              <div
                key={a.id}
                className="flex flex-wrap items-center gap-3 px-4 py-3 text-sm transition-colors hover:bg-accent/35"
              >
                <Badge variant="outline" className="shrink-0 font-normal">
                  {a.kind === 'exam' ? 'Paper' : 'Drill'}
                </Badge>
                <span className="min-w-0 flex-1 truncate font-medium">{a.presetName}</span>
                <span className="shrink-0 text-xs tabular-nums text-muted-foreground">
                  {a.correctCount}/{a.total} · {formatDuration(a.secs)} ·{' '}
                  {new Date(a.finishedAt).toLocaleDateString()}
                </span>
                <span className="w-12 shrink-0 text-right font-semibold tabular-nums">
                  {a.percent}%
                </span>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  )
}

function BookRow({ b }: { b: BookReadiness }) {
  const [open, setOpen] = useState(false)
  return (
    <div>
      <div className="flex flex-wrap items-center gap-4 px-4 py-3.5 transition-colors hover:bg-accent/25">
        <ReadinessDial value={b.readiness} size={56} />
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="truncate font-reading text-sm font-bold">{b.title}</span>
            <StatusBadge status={b.status} />
          </div>
          <p className="mt-0.5 text-xs text-muted-foreground">
            {b.chaptersTracked}/{b.chaptersTotal} chapters tracked
          </p>
        </div>
        <div className="flex flex-1 flex-wrap gap-x-5 gap-y-2 sm:max-w-md sm:justify-end">
          <div className="min-w-[100px] flex-1 sm:flex-none sm:w-24">
            <MetricBar label="Coverage" value={b.coverage} />
          </div>
          <div className="min-w-[100px] flex-1 sm:flex-none sm:w-24">
            <MetricBar label="Mastery" value={b.mastery} />
          </div>
          <div className="min-w-[100px] flex-1 sm:flex-none sm:w-24">
            <MetricBar label="Freshness" value={b.freshness} />
          </div>
        </div>
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          className="inline-flex shrink-0 items-center gap-1 text-xs font-medium text-muted-foreground hover:text-foreground"
        >
          <ChevronRight
            className={`h-3.5 w-3.5 transition-transform ${open ? 'rotate-90' : ''}`}
            aria-hidden
          />
          Per chapter
        </button>
      </div>
      {open && (
        <ul className="space-y-1.5 border-t bg-muted/20 px-5 py-3">
          {b.chapters.map((c) => (
            <li key={c.key} className="flex items-center gap-3 text-xs">
              <span className="w-6 shrink-0 text-right font-semibold tabular-nums text-muted-foreground">
                {c.chapterNumber}
              </span>
              <span className="min-w-0 flex-1 truncate">{c.chapterTitle}</span>
              <div className="glass-well h-2 w-20 shrink-0 overflow-hidden rounded-full">
                <div
                  className="h-full rounded-full"
                  style={{
                    width: `${c.readiness}%`,
                    background:
                      c.readiness >= 65
                        ? '#10b981'
                        : c.readiness >= 40
                          ? '#f59e0b'
                          : c.readiness > 0
                            ? '#f97316'
                            : 'transparent',
                  }}
                />
              </div>
              <span className="w-8 shrink-0 text-right font-semibold tabular-nums">
                {c.readiness}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

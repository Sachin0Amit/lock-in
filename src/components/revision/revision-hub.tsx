'use client'

/**
 * Revision & Mastery — the Revision Hub shell.
 *
 * The fourth primary surface of the app (Library · Builder · My Books ·
 * Revision Hub): open to everyone — no account needed, marks land in the
 * local study ledger — four tabs (Overview, Progress, Knowledge Graph,
 * Insights) and one guided revision session overlay.
 */
import { useCallback, useEffect, useState } from 'react'
import Link from 'next/link'
import {
  BrainCircuit,
  CalendarDays,
  Loader2,
  Network,
  RotateCcw,
  TrendingUp,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { useRevisionBadge } from './revision-store'
import { fetchGraph, fetchOverview, fetchProgress } from '@/lib/revision/client-api'
import type { GraphResponse, OverviewResponse, ProgressResponse, QueueItem } from '@/lib/revision/types'
import { OverviewTab } from './overview-tab'
import { ProgressTab } from './progress-tab'
import { InsightsTab } from './insights-tab'
import { KnowledgeGraph } from './knowledge-graph'
import { RevisionSession } from './revision-session'

export function RevisionHub() {
  const refreshBadge = useRevisionBadge((s) => s.refresh)

  const [overview, setOverview] = useState<OverviewResponse | null>(null)
  const [graph, setGraph] = useState<GraphResponse | null>(null)
  const [progress, setProgress] = useState<ProgressResponse | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [sessionOpen, setSessionOpen] = useState(false)
  const [sessionSeq, setSessionSeq] = useState(0)
  /* time-boxed sessions: the Overview tab may hand in a ranked subset */
  const [sessionQueue, setSessionQueue] = useState<QueueItem[] | null>(null)

  const reload = useCallback(async () => {
    const [o, g, p] = await Promise.all([fetchOverview(), fetchGraph(), fetchProgress()])
    setOverview(o)
    setGraph(g)
    setProgress(p)
    setError(o && g ? null : 'Could not load your revision data. Check your connection and retry.')
    void refreshBadge()
  }, [refreshBadge])

  useEffect(() => {
    let cancelled = false
    void (async () => {
      const [o, g, p] = await Promise.all([fetchOverview(), fetchGraph(), fetchProgress()])
      if (cancelled) return
      setOverview(o)
      setGraph(g)
      setProgress(p)
      setError(o && g ? null : 'Could not load your revision data. Check your connection and retry.')
      setLoading(false)
      void refreshBadge()
    })()
    return () => {
      cancelled = true
    }
  }, [refreshBadge])

  const openSession = useCallback((subset?: QueueItem[]) => {
    setSessionQueue(subset ?? null)
    setSessionSeq((s) => s + 1)
    setSessionOpen(true)
  }, [])

  if (loading && !overview) {
    return (
      <div className="flex h-64 items-center justify-center">
        <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" aria-hidden />
        <span className="ml-2 text-sm text-muted-foreground">Loading your ledger…</span>
      </div>
    )
  }

  if ((error || !overview) && !loading) {
    return (
      <div className="mx-auto max-w-md px-4 py-16 text-center sm:px-6">
        <p className="font-reading text-xl font-bold">Something went wrong</p>
        <p className="mt-2 text-sm text-muted-foreground">
          {error ?? 'Your revision data could not be loaded.'}
        </p>
        <Button onClick={() => void reload()} className="mt-6">
          Retry
        </Button>
      </div>
    )
  }

  if (!overview) return null

  return (
    <div className="mx-auto w-full max-w-page px-4 pb-16 pt-8 sm:px-6">
      <header className="glass-card relative mb-6 overflow-hidden rounded-[28px] p-5 sm:p-6">
        <span
          aria-hidden
          className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[radial-gradient(circle,oklch(0.68_0.15_172/0.28)_0%,transparent_68%)] dark:bg-[radial-gradient(circle,oklch(0.58_0.16_168/0.28)_0%,transparent_68%)]"
        />
        <span
          aria-hidden
          className="pointer-events-none absolute -bottom-20 left-8 h-56 w-56 rounded-full bg-[radial-gradient(circle,oklch(0.72_0.12_208/0.18)_0%,transparent_70%)] dark:bg-[radial-gradient(circle,oklch(0.52_0.14_206/0.2)_0%,transparent_70%)]"
        />
        <div className="relative">
          <nav aria-label="Breadcrumb" className="glass-pill mb-3 inline-flex items-center gap-1.5 px-3 py-1 text-xs font-medium text-muted-foreground">
            <Link href="/" className="hover:text-foreground">
              Library
            </Link>
            <span aria-hidden>/</span>
            <span className="text-foreground/85">Revision Hub</span>
          </nav>
          <div className="flex flex-wrap items-center gap-3.5">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-[oklch(0.66_0.15_176)] via-[oklch(0.55_0.155_164)] to-[oklch(0.46_0.14_156)] text-white shadow-[inset_0_1px_0_0_oklch(1_0_0/0.55),0_8px_18px_-6px_oklch(0.5_0.15_164/0.5)]">
              <BrainCircuit className="h-5 w-5" aria-hidden />
            </span>
            <div>
              <h1 className="font-reading text-2xl font-bold tracking-tight sm:text-3xl">
                Revision Hub
              </h1>
              <p className="text-sm text-muted-foreground">
                Spaced repetition, knowledge graph and honest analytics — from your own study ledger.
              </p>
            </div>
          </div>
        </div>
      </header>

      <Tabs defaultValue="overview">
        <TabsList className="mb-6 h-auto w-full flex-wrap justify-start gap-1 sm:h-9 sm:w-auto sm:justify-center">
          <TabsTrigger value="overview" className="gap-1.5">
            <RotateCcw className="h-4 w-4" aria-hidden /> Overview
          </TabsTrigger>
          <TabsTrigger value="progress" className="gap-1.5">
            <TrendingUp className="h-4 w-4" aria-hidden /> Progress
          </TabsTrigger>
          <TabsTrigger value="graph" className="gap-1.5">
            <Network className="h-4 w-4" aria-hidden /> Knowledge graph
          </TabsTrigger>
          <TabsTrigger value="insights" className="gap-1.5">
            <CalendarDays className="h-4 w-4" aria-hidden /> Insights
          </TabsTrigger>
        </TabsList>
        <TabsContent value="overview">
          <OverviewTab
            overview={overview}
            onChanged={() => void reload()}
            onOpenSession={openSession}
          />        </TabsContent>
        <TabsContent value="progress">
          {progress ? (
            <ProgressTab progress={progress} onChanged={() => void reload()} />
          ) : (
            <p className="rounded-xl border border-dashed bg-card/40 p-6 text-sm text-muted-foreground">
              Your progress data could not be loaded — retry above.
            </p>
          )}
        </TabsContent>
        <TabsContent value="graph">
          <KnowledgeGraph graph={graph} loading={loading} onChanged={() => void reload()} />
        </TabsContent>
        <TabsContent value="insights">
          <InsightsTab overview={overview} onChanged={() => void reload()} />
        </TabsContent>
      </Tabs>

      <RevisionSession
        key={sessionSeq}
        queue={sessionQueue ?? overview.queue}
        open={sessionOpen}
        onOpenChange={setSessionOpen}
        onSessionDone={() => void reload()}
      />
    </div>
  )
}

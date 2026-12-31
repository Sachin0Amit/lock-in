'use client'

/**
 * Revision & Mastery — global badge state (zustand, no persist).
 *
 * The header chip subscribes to this; every marking surface refreshes it
 * after a write so "N due" stays live without polling.
 */
import { create } from 'zustand'
import type { RevisionSummaryCompact } from '@/lib/revision/types'

interface BadgeState {
  summary: RevisionSummaryCompact | null
  loading: boolean
  refresh: (force?: boolean) => Promise<void>
}

let inflight: Promise<void> | null = null
let lastFetchedAt = 0

export const useRevisionBadge = create<BadgeState>((set) => ({
  summary: null,
  loading: false,
  refresh: async (force = false) => {
    if (inflight) return inflight
    if (!force && Date.now() - lastFetchedAt < 2500) return
    set({ loading: true })
    inflight = (async () => {
      try {
        const res = await fetch('/api/revision/overview?summary=1', { cache: 'no-store' })
        if (!res.ok) {
          set({ summary: null, loading: false })
          return
        }
        const summary = (await res.json()) as RevisionSummaryCompact
        lastFetchedAt = Date.now()
        set({ summary, loading: false })
      } catch {
        set({ summary: null, loading: false })
      } finally {
        inflight = null
      }
    })()
    return inflight
  },
}))

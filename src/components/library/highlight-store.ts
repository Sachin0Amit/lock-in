'use client'

/**
 * Highlighter store — the reader's private, multi-colour highlights.
 *
 * Owner directive 2026-11-11: "add feature to highlight of text with
 * different color highlighter advanced features" (PROPOSED_FEATURES ST-02's
 * highlighting half, upgraded to a full highlighter). Persistence follows the
 * bookmarks pattern: device-local via zustand persist, no account needed.
 *
 * Each TEXT highlight is anchored to one rendered `data-hl` host (a RichText
 * string inside one lesson — see math.tsx) by character offsets in that
 * host's rendered text, so quiz/exercise interactivity elsewhere in a block
 * can never shift a highlight. The captured plain text is stored too, so
 * the highlights panel can always show (and jump to) the quote even if a
 * later content edit moves the paint target.
 *
 * Owner directive 2026-12-04: "add a features like highliter as triple tap
 * and drag i get box tranlucent to highlist anything in box xhape any where
 * on book on svg or img integrate it with highliter as it is double tap and
 * drag" — BOX highlights. Owner directive 2026-12-05 REPLACED the gesture:
 * the "Box highlighter" toggle above the reading pane switches draw mode
 * on, and a plain press-drag frames the translucent rectangle over
 * ANYTHING in the reading pane (prose, an SVG figure, a raster image, a
 * table) — geometry, not text, so it works where text selection cannot.
 * Anchored to the lesson-body block it was drawn over (block index in the
 * pane) with fraction-of-block coordinates, so reflows (font scale,
 * viewport) reposition it proportionally. Same colours, same palette, same
 * panel, same persistence as text highlights.
 *
 * Owner directive 2026-12-04 (the follow-up): "i should be able to drag the
 * box also after selection highlight feature updation" — a COMMITTED box
 * is draggable: press, move, release re-anchors it where it lands (block,
 * fractions and label recomputed), the same way it was first anchored at
 * draw time. A press without movement stays a click (the popover).
 *
 * Owner directive 2026-12-05: "i also want to be able to resize the box" —
 * a committed box carries eight corner/edge handles; dragging one resizes
 * it and pointer-up re-anchors exactly like a move (same moveBox action:
 * geometry + label rewritten, colour, note and identity kept).
 *
 * Owner directive 2026-12-06: "the box highliter should [have an]other
 * method to activete it using cursor" — the reading pane's right-click
 * context menu carries the same draw-mode switch as the toggle pill (the
 * store itself is unchanged; add() now returns the new id so the layer can
 * light the just-committed box's resize handles for a beat).
 */
import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export type HighlightColor = 'yellow' | 'green' | 'blue' | 'pink' | 'purple' | 'orange'

/** a classic text highlight — char range inside one `data-hl` host */
export interface TextHighlight {
  kind: 'text'
  id: string
  /** the lesson the highlight belongs to (lesson ids are stable forever) */
  lessonId: string
  /** anchor: the `data-hl` host key inside that lesson, e.g. "12.p" */
  host: string
  /** character range in the host's rendered text (start < end) */
  start: number
  end: number
  /** the plain text that was selected, kept for the panel + repaint sanity */
  text: string
  color: HighlightColor
  /** optional private note attached to the highlight */
  note?: string
  createdAt: number
}

/** a translucent box highlight — drawn with the Box-highlighter toggle
 * (owner directives 2026-12-04 and 2026-12-05), over anything. Geometry is
 * fractions of the anchor block's border box, so the box follows the
 * content through font-scale and viewport reflows. The anchor is (re)written
 * at draw time, at drag-to-move time and at drag-a-handle-to-resize time —
 * the block the box was last pressed over. */
export interface BoxHighlight {
  kind: 'box'
  id: string
  /** the lesson the highlight belongs to (lesson ids are stable forever) */
  lessonId: string
  /** anchor: the index of the lesson-body block (the direct child of
   * .lesson-body containing the drag start) — block order is content, so
   * it is as stable as the lesson itself */
  block: number
  /** geometry as fractions (0..1, may exceed on cross-block drags) of the
   * anchor block's border box: x/y of the top-left corner + width/height */
  x: number
  y: number
  w: number
  h: number
  /** what the box was drawn over ("Figure 3", "Image", the paragraph's
   * opening words…) — the panel label, captured once at draw time */
  label: string
  color: HighlightColor
  /** optional private note attached to the highlight */
  note?: string
  createdAt: number
}

export type Highlight = TextHighlight | BoxHighlight

/** UI metadata for the palette — swatch classes live in globals.css. */
export const HIGHLIGHT_COLORS: { id: HighlightColor; label: string }[] = [
  { id: 'yellow', label: 'Yellow' },
  { id: 'green', label: 'Green' },
  { id: 'blue', label: 'Blue' },
  { id: 'pink', label: 'Pink' },
  { id: 'purple', label: 'Purple' },
  { id: 'orange', label: 'Orange' },
]

function newId(): string {
  return `hl_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`
}

interface HighlightState {
  /** lessonId → highlightId → highlight (stable per-lesson reference for
   *  the painter + panel selectors) */
  byLesson: Record<string, Record<string, Highlight>>
  /** create a highlight (text or box); returns its id */
  add: (h: Omit<TextHighlight, 'id' | 'createdAt' | 'kind'> & { kind?: 'text' } | Omit<BoxHighlight, 'id' | 'createdAt' | 'kind'> & { kind?: 'box' }) => string
  setColor: (id: string, color: HighlightColor) => void
  setNote: (id: string, note: string) => void
  /** drag-to-move OR drag-a-handle-to-resize a committed box (owner
   *  directives 2026-12-04 / 2026-12-05): re-anchor it to a new block +
   *  fraction geometry (and the new block's label); colour, note and
   *  identity stay. Text highlights ignore it. */
  moveBox: (
    id: string,
    geom: { block: number; x: number; y: number; w: number; h: number; label: string },
  ) => void
  remove: (id: string) => void
  clearLesson: (lessonId: string) => void
}

/** stable empty record for selectors so React re-renders stay honest */
const EMPTY: Record<string, Highlight> = {}

/** highlights of one lesson, as a stable reference (EMPTY when none) */
export const lessonHighlights = (s: HighlightState, lessonId: string) =>
  s.byLesson[lessonId] ?? EMPTY

export const useHighlightStore = create<HighlightState>()(
  persist(
    (set) => ({
      byLesson: {},
      add: (h) => {
        const id = newId()
        const kind = h.kind ?? ('host' in h ? 'text' : 'box')
        const full: Highlight =
          kind === 'box'
            ? { ...(h as Omit<BoxHighlight, 'id' | 'createdAt' | 'kind'>), kind: 'box', id, createdAt: Date.now() }
            : { ...(h as Omit<TextHighlight, 'id' | 'createdAt' | 'kind'>), kind: 'text', id, createdAt: Date.now() }
        set((s) => ({
          byLesson: {
            ...s.byLesson,
            [full.lessonId]: { ...(s.byLesson[full.lessonId] ?? {}), [id]: full },
          },
        }))
        return id
      },
      setColor: (id, color) =>
        set((s) => {
          const byLesson: Record<string, Record<string, Highlight>> = {}
          let changed = false
          for (const [lessonId, rec] of Object.entries(s.byLesson)) {
            if (id in rec) {
              const hl = rec[id]
              byLesson[lessonId] = { ...rec, [id]: { ...hl, color } }
              changed = true
            } else {
              byLesson[lessonId] = rec
            }
          }
          return changed ? { byLesson } : {}
        }),
      setNote: (id, note) =>
        set((s) => {
          const byLesson: Record<string, Record<string, Highlight>> = {}
          let changed = false
          for (const [lessonId, rec] of Object.entries(s.byLesson)) {
            if (id in rec) {
              const hl = rec[id]
              byLesson[lessonId] = {
                ...rec,
                [id]: { ...hl, note: note.trim() ? note.trim() : undefined },
              }
              changed = true
            } else {
              byLesson[lessonId] = rec
            }
          }
          return changed ? { byLesson } : {}
        }),
      moveBox: (id, geom) =>
        set((s) => {
          const byLesson: Record<string, Record<string, Highlight>> = {}
          let changed = false
          for (const [lessonId, rec] of Object.entries(s.byLesson)) {
            if (id in rec) {
              const hl = rec[id]
              /* geometry + label re-anchored; colour, note and identity kept */
              byLesson[lessonId] =
                hl.kind === 'box' ? { ...rec, [id]: { ...hl, ...geom } } : rec
              changed = changed || hl.kind === 'box'
            } else {
              byLesson[lessonId] = rec
            }
          }
          return changed ? { byLesson } : {}
        }),
      remove: (id) =>
        set((s) => {
          const byLesson: Record<string, Record<string, Highlight>> = {}
          let changed = false
          for (const [lessonId, rec] of Object.entries(s.byLesson)) {
            if (id in rec) {
              const next = { ...rec }
              delete next[id]
              byLesson[lessonId] = next
              changed = true
            } else {
              byLesson[lessonId] = rec
            }
          }
          return changed ? { byLesson } : {}
        }),
      clearLesson: (lessonId) =>
        set((s) => {
          if (!s.byLesson[lessonId]) return {}
          const next = { ...s.byLesson }
          delete next[lessonId]
          return { byLesson: next }
        }),
    }),
    {
      name: 'lockin-highlights',
      version: 2,
      /* v1 (text-only highlights) → v2 (text | box): every stored entry
       * gains kind:'text'. Box entries are new and cannot exist in v1. */
      migrate: (state) => {
        const s = state as { byLesson?: Record<string, Record<string, TextHighlight>> } | null
        if (!s || !s.byLesson) return state as HighlightState
        const byLesson: Record<string, Record<string, Highlight>> = {}
        for (const [lessonId, rec] of Object.entries(s.byLesson)) {
          const next: Record<string, Highlight> = {}
          for (const [id, h] of Object.entries(rec ?? {})) {
            next[id] = { ...(h as TextHighlight), kind: 'text' }
          }
          byLesson[lessonId] = next
        }
        return { ...(state as object), byLesson } as HighlightState
      },
    },
  ),
)

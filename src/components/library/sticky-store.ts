'use client'

/**
 * Sticky notes store — free-floating annotation cards pinned anywhere in
 * the reading pane.
 *
 * Owner directive 2026-12-12 (verbatim): "create a sticky notes feature
 * like where every my mouse pointer is in my books there i press ctrl + s
 * and stricky notes box appear which can be resizes etcs , i can add text ,
 * copy paste text , paste image , so make such a advanced feature for my
 * books"
 *
 * Ctrl+S (⌘S) drops a sticky note AT THE POINTER; the card types rich
 * text (copy-paste included, natively — it is a contenteditable), pastes
 * AND drops images (downscaled through a canvas so device storage stays
 * sane), drags by its header, resizes by its corner grip, cycles the same
 * six colours the highlighter wears and erases from its own header.
 *
 * Anchoring follows the box-highlighter pattern (owner directives
 * 2026-12-04/05): a note is pinned to the lesson-body block it was
 * dropped over, with its top-left corner stored as fractions of that
 * block's border box — so font-scale and viewport reflows carry the note
 * with the content it annotates. Dragging a note re-anchors it to the
 * block under its centre, exactly the anchoring a fresh drop gets. The
 * note's SIZE is the reader's own choice, so width/height stay in pane
 * pixels. Stacking (z) is per-lesson and persisted, so bringing a note
 * to the front survives reloads.
 *
 * Persistence follows the bookmarks/highlights pattern: device-local via
 * zustand persist, no account needed — with one guard the older stores
 * never needed: pasted images live inside the note's html as data URLs,
 * so a localStorage quota overflow must not crash the reader. The custom
 * safe storage below swallows the throw (and raises a window event the
 * sticky layer shows as a small toast) instead of letting it escape.
 */
import { create } from 'zustand'
import { createJSONStorage, persist, type StateStorage } from 'zustand/middleware'
import { HIGHLIGHT_COLORS, type HighlightColor } from './highlight-store'

/** a sticky note — one annotation card in one lesson (lesson ids are
 *  stable forever) */
export interface StickyNote {
  id: string
  lessonId: string
  /** anchor: the index of the lesson-body block the note was dropped
   *  over (dragging re-anchors) — block order is content, so it is as
   *  stable as the lesson itself */
  block: number
  /** the top-left corner as fractions (0..1, may exceed on drags past
   *  the block's edge) of the anchor block's border box */
  x: number
  y: number
  /** the reader's chosen size, in pane pixels (a note's size is a
   *  personal choice, not content-relative) */
  w: number
  h: number
  /** the paper colour — the highlighter's own six */
  color: HighlightColor
  /** the card's rich-text body (text + pasted <img> data URLs) */
  html: string
  createdAt: number
  /** stacking order inside the lesson (higher = in front); raised on
   *  every press, persisted so the front note survives reloads */
  z: number
}

interface StickyState {
  /** lessonId → noteId → note (stable per-lesson reference for the
   *  layer + panel selectors) */
  byLesson: Record<string, Record<string, StickyNote>>
  /** create a note; returns its id (z is assigned on top of the
   *  lesson's stack) */
  add: (n: Omit<StickyNote, 'id' | 'createdAt' | 'z'>) => string
  /** drag-to-move: re-anchor to a new block + fraction corner; size,
   *  colour, html, z and identity stay */
  move: (id: string, geom: { block: number; x: number; y: number }) => void
  /** corner-grip resize: new size in pane pixels; the anchor corner
   *  (top-left) never moves */
  resize: (id: string, size: { w: number; h: number }) => void
  /** the debounced heartbeat of the contenteditable body */
  setContent: (id: string, html: string) => void
  /** cycle the paper colour through the highlighter's palette */
  cycleColor: (id: string) => void
  /** bring the note to the top of the lesson's stack */
  raise: (id: string) => void
  remove: (id: string) => void
  clearLesson: (lessonId: string) => void
}

/** stable empty record for selectors so React re-renders stay honest */
const EMPTY: Record<string, StickyNote> = {}

/** notes of one lesson, as a stable reference (EMPTY when none) */
export const lessonNotes = (s: StickyState, lessonId: string) =>
  s.byLesson[lessonId] ?? EMPTY

function newId(): string {
  return `sn_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`
}

/** localStorage with a quota guard: pasted images make sticky notes the
 *  first store whose payload can genuinely overflow the ~5 MB device
 *  budget — the throw is swallowed (the reader keeps reading and the
 *  note keeps working in-memory) and a window event tells the sticky
 *  layer to toast the loss honestly instead of crashing the page */
const safeLocalStorage: StateStorage = {
  getItem: (name) => {
    try {
      return localStorage.getItem(name)
    } catch {
      return null
    }
  },
  setItem: (name, value) => {
    try {
      localStorage.setItem(name, value)
    } catch {
      if (typeof window !== 'undefined') {
        window.dispatchEvent(new CustomEvent('sn-storage-full'))
      }
    }
  },
  removeItem: (name) => {
    try {
      localStorage.removeItem(name)
    } catch {
      /* nothing to do — the item is already unreachable */
    }
  },
}

/** rewrite one lesson's record, keeping every other lesson untouched */
function withLesson(
  s: StickyState,
  lessonId: string,
  fn: (rec: Record<string, StickyNote>) => Record<string, StickyNote>,
): Partial<StickyState> {
  if (!s.byLesson[lessonId]) return {}
  return { byLesson: { ...s.byLesson, [lessonId]: fn(s.byLesson[lessonId]) } }
}

/** map one note of one lesson, keeping the rest of the record untouched */
function mapNote(
  s: StickyState,
  id: string,
  fn: (n: StickyNote) => StickyNote,
): Partial<StickyState> {
  for (const [lessonId, rec] of Object.entries(s.byLesson)) {
    if (id in rec) return withLesson(s, lessonId, (r) => ({ ...r, [id]: fn(rec[id]) }))
  }
  return {}
}

export const useStickyStore = create<StickyState>()(
  persist(
    (set) => ({
      byLesson: {},
      add: (n) => {
        const id = newId()
        set((s) => {
          const rec = s.byLesson[n.lessonId] ?? {}
          const topZ = Math.max(0, ...Object.values(rec).map((k) => k.z))
          const full: StickyNote = { ...n, id, createdAt: Date.now(), z: topZ + 1 }
          return { byLesson: { ...s.byLesson, [n.lessonId]: { ...rec, [id]: full } } }
        })
        return id
      },
      move: (id, geom) => set((s) => mapNote(s, id, (n) => ({ ...n, ...geom }))),
      resize: (id, size) => set((s) => mapNote(s, id, (n) => ({ ...n, ...size }))),
      setContent: (id, html) =>
        set((s) => mapNote(s, id, (n) => (n.html === html ? n : { ...n, html }))),
      cycleColor: (id) =>
        set((s) =>
          mapNote(s, id, (n) => {
            const i = HIGHLIGHT_COLORS.findIndex((c) => c.id === n.color)
            const next = HIGHLIGHT_COLORS[(i + 1) % HIGHLIGHT_COLORS.length].id
            return { ...n, color: next }
          }),
        ),
      raise: (id) =>
        set((s) => {
          for (const [lessonId, rec] of Object.entries(s.byLesson)) {
            if (!(id in rec)) continue
            const topZ = Math.max(0, ...Object.values(rec).map((k) => k.z))
            if (rec[id].z >= topZ) return {} // already the front note
            return withLesson(s, lessonId, (r) => ({ ...r, [id]: { ...r[id], z: topZ + 1 } }))
          }
          return {}
        }),
      remove: (id) =>
        set((s) => {
          for (const [lessonId, rec] of Object.entries(s.byLesson)) {
            if (!(id in rec)) continue
            const next = { ...rec }
            delete next[id]
            return { byLesson: { ...s.byLesson, [lessonId]: next } }
          }
          return {}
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
      name: 'lockin-sticky-notes',
      version: 1,
      storage: createJSONStorage(() => safeLocalStorage),
    },
  ),
)

'use client'

/**
 * Highlighter layer — the interactive half of the reader's multi-colour
 * highlighter (owner directive 2026-11-11).
 *
 * Owner-visible behaviour:
 *  - select text anywhere in the reading pane → a floating palette offers
 *    six highlighter colours PLUS an undo button that erases whatever the
 *    selection itself has highlighted (owner directive 2026-11-11: “where
 *    you choose the colour, there also undo the selected highlight”)
 *  - THE BOX HIGHLIGHTER IS CTRL+DRAG (owner directive 2026-12-06:
 *    “make the box highliter be when i press ctrl and drag then it
 *    should highlite … remove that box highliter icon from the corner”,
 *    superseding the 2026-12-05 toggle — and its 2026-12-06 right-click
 *    switch, and the 2026-12-04 triple-tap before it): hold Ctrl (⌘ on a
 *    Mac) and press-DRAG anywhere in the reading pane to frame a
 *    translucent box over anything — prose, an SVG figure, a raster
 *    image, a table. No mode to switch on and no button to reach for —
 *    the corner pill is gone by the same directive; the pane wears its
 *    crosshair the whole time the modifier is held, and a plain drag is
 *    never intercepted. The same six-colour palette commits it; the box
 *    lands in the same panel with the same notes and persistence.
 *    Geometry, not text — the complement to the double-tap-and-drag text
 *    highlighter, covering everything text selection cannot reach.
 *  - RIGHT-CLICK A COMMITTED BOX (the survivor of the 2026-12-06 menu,
 *    now that activation lives on Ctrl+drag): a small menu at the
 *    cursor offers “Erase this box”. Right-click anywhere else is the
 *    browser's native menu again — nothing of ours swallows it.
 *  - AFTER A COLOUR COMMITS, the new box wears its resize handles for ~3
 *    seconds (owner directive 2026-12-06: “after i highlite using box i
 *    should be able to resize the box”) — resizing is not a hidden
 *    hover-only trick but on screen the moment the ink lands; the handle
 *    grab area is 22 px (a 12 px dot + an invisible apron).
 *  - DRAG a committed box to MOVE it (owner directive 2026-12-04, the
 *    follow-up: “i should be able to drag the box also after selection
 *    highlight feature updation”): press on the box and move — past 6 px
 *    of travel it rides the pointer (clamped to the reading pane) and on
 *    release re-anchors to the block under its centre, exactly the
 *    anchoring a fresh draw gets; label and panel row follow. A press
 *    without movement stays a click → the popover.
 *  - RESIZE a committed box by its handles (owner directive 2026-12-05:
 *    “i also want to be able to resize the box”): hover a box (or tap it —
 *    the open popover keeps it selected) and its eight corner/edge
 *    handles appear; drag one to resize, clamped to the pane with a 16 px
 *    floor; release re-anchors exactly like a move.
 *  - click an existing highlight (mark or box) → recolour it, attach/edit a
 *    private note, copy the quote (text only), or erase it
 *  - the footer "Highlights" panel lists every highlight of the lesson with
 *    jump-to, note editing, delete, copy-all and clear-all
 *  - everything persists on the device (localStorage), like bookmarks
 *
 * Painting itself lives in highlight-dom.ts; state in highlight-store.ts.
 * The layer also repaints on DOM mutations (quiz answers, collapsible
 * solutions opening/closing) — marks inside content that is currently
 * unmounted simply re-appear next time it opens.
 */
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import {
  Check,
  Copy,
  Eraser,
  Highlighter,
  LocateFixed,
  Pencil,
  SquareDashed,
  Trash2,
  X,
} from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible'
import {
  HIGHLIGHT_COLORS,
  lessonHighlights,
  useHighlightStore,
  type BoxHighlight,
  type Highlight,
  type HighlightColor,
  type TextHighlight,
} from './highlight-store'
import {
  flashMark,
  paintAll,
  selectionAnchor,
  type SelAnchor,
} from './highlight-dom'

/* ------------------------------------------------------------------ */
/* Swatch                                                              */
/* ------------------------------------------------------------------ */

export function ColorDot({ color, size = 14 }: { color: string; size?: number }) {
  return (
    <span
      aria-hidden
      className={`hl-swatch hl-${color}`}
      style={{ width: size, height: size }}
    />
  )
}

/* ------------------------------------------------------------------ */
/* Box highlights — toggle-mode geometry (owner 2026-12-05)             */
/* ------------------------------------------------------------------ */

const isBox = (h: Highlight): h is BoxHighlight => h.kind === 'box'
const isText = (h: Highlight): h is TextHighlight => h.kind === 'text'

/** the eight resize handles of a committed box — corners + edges */
const BOX_HANDLES = ['nw', 'n', 'ne', 'e', 'se', 's', 'sw', 'w'] as const
type BoxHandle = (typeof BOX_HANDLES)[number]

/** the pane's direct block children — the box overlay layer AND the
 *  sticky-note layer excluded, so block indices stay stable no matter
 *  which annotation layers are mounted */
export function paneBlocks(root: HTMLElement): HTMLElement[] {
  return Array.from(root.children).filter(
    (k): k is HTMLElement =>
      k instanceof HTMLElement &&
      !k.classList.contains('hl-box-layer') &&
      !k.classList.contains('sn-layer'),
  )
}

/** the direct pane child under a client point (nearest-by-rect fallback for
 *  points in margin gaps) — the anchor of a box highlight; the sticky
 *  notes borrow it for their own anchoring */
export function blockAt(
  root: HTMLElement,
  clientX: number,
  clientY: number,
): { el: HTMLElement; index: number } | null {
  const kids = paneBlocks(root)
  const deep = document.elementFromPoint(clientX, clientY)
  if (deep && root.contains(deep)) {
    let el: HTMLElement | null = deep instanceof HTMLElement ? deep : deep.parentElement
    while (el && el !== root && el.parentElement !== root) el = el.parentElement
    if (el && el !== root) {
      const index = kids.indexOf(el)
      if (index >= 0) return { el, index }
    }
  }
  let best: { el: HTMLElement; index: number; d: number } | null = null
  for (let i = 0; i < kids.length; i++) {
    const r = kids[i].getBoundingClientRect()
    if (!r.width && !r.height) continue
    const dx = clientX < r.left ? r.left - clientX : clientX > r.right ? clientX - r.right : 0
    const dy = clientY < r.top ? r.top - clientY : clientY > r.bottom ? clientY - r.bottom : 0
    const d = Math.hypot(dx, dy)
    if (!best || d < best.d) best = { el: kids[i], index: i, d }
  }
  return best ? { el: best.el, index: best.index } : null
}

/** a human label for what a box was drawn over — captured once at draw time
 *  and kept in the store, so the panel can always describe the box */
function blockLabel(el: HTMLElement): string {
  if (el.tagName === 'FIGURE') {
    const cap = el.querySelector('figcaption')
    const head = (cap?.querySelector('.font-semibold, strong, b')?.textContent ?? '').trim()
    if (/^(Figure|Table|Illustration) \d+/.test(head)) return head
    const t = (cap?.textContent ?? '').trim().replace(/\s+/g, ' ')
    if (t) return `Image — ${t.slice(0, 42)}`
    return 'Image'
  }
  if (/^H[1-6]$/.test(el.tagName)) {
    const t = (el.textContent ?? '').trim().replace(/\s+/g, ' ')
    return t ? `§ ${t.slice(0, 44)}` : 'Section'
  }
  const t = (el.textContent ?? '').trim().replace(/\s+/g, ' ')
  return t ? `“${t.slice(0, 46)}…”` : 'Box'
}

/* ------------------------------------------------------------------ */
/* Highlighter — selection palette + mark popover + paint loop           */
/* ------------------------------------------------------------------ */

interface ToolbarState {
  x: number
  y: number
  anchor: SelAnchor
  /** ids of this lesson's highlights intersecting the selection — non-empty
   *  exactly when the selected text carries a highlight, which is when the
   *  palette's undo button goes live */
  overlapping: string[]
  below: boolean
}

interface PopoverState {
  id: string
  x: number
  y: number
  below: boolean
}

/** the right-click menu of a committed box (owner directive 2026-12-06,
 *  re-scoped by the Ctrl+drag follow-up: the activation rows left with the
 *  mode, the erase row stayed) — `boxId` is set whenever the menu is open */
interface BoxMenuState {
  x: number
  y: number
  boxId?: string
}

export function HighlighterLayer({
  lessonId,
  rootRef,
}: {
  lessonId: string
  rootRef: React.RefObject<HTMLElement | null>
}) {
  const add = useHighlightStore((s) => s.add)
  const remove = useHighlightStore((s) => s.remove)
  const setColor = useHighlightStore((s) => s.setColor)
  const moveBox = useHighlightStore((s) => s.moveBox)
  const hls = useHighlightStore((s) => lessonHighlights(s, lessonId))
  const list = useMemo(() => Object.values(hls), [hls])

  const [toolbar, setToolbar] = useState<ToolbarState | null>(null)
  const [popover, setPopover] = useState<PopoverState | null>(null)
  const popoverRef = useRef<HTMLDivElement>(null)
  const paintingRef = useRef(false)

  /* ---- box highlights ---- */
  /** the pane element, once mounted — the portal target for the overlay */
  const [host, setHost] = useState<HTMLElement | null>(null)
  /** the live drag preview, in pane-relative pixels */
  const [draft, setDraft] = useState<{ l: number; t: number; w: number; h: number } | null>(null)
  /** the just-drawn box awaiting a colour choice */
  const [boxPalette, setBoxPalette] = useState<{
    x: number
    y: number
    below: boolean
    geom: Pick<BoxHighlight, 'block' | 'x' | 'y' | 'w' | 'h'>
    label: string
  } | null>(null)
  /** id → pane-relative pixel geometry of every committed box */
  const [boxPos, setBoxPos] = useState<
    Record<string, { left: number; top: number; width: number; height: number }>
  >({})
  /** bumped by the resize/mutation observers to re-sync box geometry */
  const [layoutTick, setLayoutTick] = useState(0)
  /** armed by a Ctrl-press in the pane (owner directive 2026-12-06): {start
   *  point, drawing?, pointerId} — the Ctrl+drag that frames the translucent
   *  rectangle; the modifier IS the mode, there is no toggle any more */
  const armRef = useRef<{ x: number; y: number; drawing: boolean; pointerId: number } | null>(null)

  /* ---- drag-to-move a committed box (owner directive 2026-12-04, the
   * follow-up: “i should be able to drag the box also after selection
   * highlight feature updation”). Pointer-down on a committed box arms a
   * move gesture; ≥6 px of travel engages it (below that it is a click →
   * the popover). The box then rides the pointer, clamped to the pane, and
   * pointer-up re-anchors it to the block under its centre — the same
   * anchoring a fresh draw receives. */
  /** the live move/resize override, in pane-relative pixels — one shape
   *  serves both gestures; `mode` picks the styling (lifted ring vs the
   *  same ring + visible handles) */
  const [boxDrag, setBoxDrag] = useState<{
    id: string
    mode: 'move' | 'resize'
    left: number
    top: number
    width: number
    height: number
  } | null>(null)
  /** the armed gesture — a stable mutable object shared with the window
   *  listeners (moved/cur* update as the drag runs) */
  const boxDragRef = useRef<{
    id: string
    pointerId: number
    startX: number
    startY: number
    left: number
    top: number
    width: number
    height: number
    moved: boolean
    cleanup: () => void
  } | null>(null)
  /** the armed resize gesture (owner directive 2026-12-05) — same shape as
   *  the move gesture plus which handle is being dragged */
  const boxResizeRef = useRef<{
    id: string
    handle: BoxHandle
    pointerId: number
    startX: number
    startY: number
    left: number
    top: number
    width: number
    height: number
    moved: boolean
    cleanup: () => void
  } | null>(null)
  /** when the last move/resize drag ended — the click a browser fires right
   *  after a drag must not pop the popover */
  const lastBoxDragEndRef = useRef(0)
  /** when the last Ctrl-draw ended — macOS maps Ctrl+click to right-click,
   *  so a contextmenu can fire milliseconds after a draw's pointerup; a
   *  menu riding that tail would read as a bug, so it is suppressed for a
   *  beat */
  const lastDrawEndRef = useRef(0)
  /** the right-click context menu (owner directive 2026-12-06) — the
   *  cursor-path switch of the box highlighter, plus “Erase this box”
   *  when the right-click landed on one */
  const [boxMenu, setBoxMenu] = useState<BoxMenuState | null>(null)
  const boxMenuRef = useRef<HTMLDivElement>(null)
  /** the box committed last (owner directive 2026-12-06) — its handles stay
   *  visible ~3 s so “it resizes” is on screen the moment the colour lands */
  const [freshBox, setFreshBox] = useState<string | null>(null)

  const boxes = useMemo(() => list.filter(isBox), [list])

  /* the overlay portals into the pane itself (absolute inset-0), so boxes
   * scroll with the content and never fight the page flow */
  useEffect(() => {
    setHost(rootRef.current)
  }, [rootRef])

  /* paint whenever this lesson's highlights change (and on mount) —
   * text highlights only; boxes are geometric overlays, painted by the
   * portal layer below */
  useEffect(() => {
    paintAll(rootRef.current, list.filter(isText))
  }, [list, lessonId, rootRef])

  /* repaint after DOM mutations inside the reading pane (quiz answers,
   * collapsible solutions, …) — our own painting is filtered out */
  useEffect(() => {
    const root = rootRef.current
    if (!root || typeof MutationObserver !== 'function') return
    let timer: number | undefined
    const observer = new MutationObserver(() => {
      if (paintingRef.current) return
      window.clearTimeout(timer)
      timer = window.setTimeout(() => {
        const el = rootRef.current
        if (!el) return
        paintingRef.current = true
        paintAll(el, list.filter(isText))
        window.setTimeout(() => {
          paintingRef.current = false
        }, 50)
      }, 300)
    })
    observer.observe(root, { childList: true, subtree: true, characterData: true })
    return () => {
      observer.disconnect()
      window.clearTimeout(timer)
    }
  }, [list, rootRef])

  /* ---- box geometry: pane-relative pixels re-synced from each box's
   * anchor block on every reflow (font scale, viewport, quiz toggles) —
   * our own overlay's mutations are filtered out */
  const recomputeBoxes = useCallback(() => {
    const root = rootRef.current
    if (!root) return
    const rootRect = root.getBoundingClientRect()
    const kids = paneBlocks(root)
    const next: Record<string, { left: number; top: number; width: number; height: number }> = {}
    for (const b of boxes) {
      const el = kids[b.block]
      if (!el) continue // block gone (content edited) — box dormant, kept in store
      const r = el.getBoundingClientRect()
      if (r.width < 1 || r.height < 1) continue
      next[b.id] = {
        left: r.left - rootRect.left + r.width * b.x,
        top: r.top - rootRect.top + r.height * b.y,
        width: r.width * b.w,
        height: r.height * b.h,
      }
    }
    setBoxPos(next)
  }, [boxes, rootRef])

  useLayoutEffect(() => {
    recomputeBoxes()
  }, [recomputeBoxes, layoutTick])

  useEffect(() => {
    const root = rootRef.current
    if (!root || typeof MutationObserver !== 'function') return
    let timer: number | undefined
    const bump = () => setLayoutTick((t) => t + 1)
    const mo = new MutationObserver((muts) => {
      const ours = muts.every(
        (m) =>
          m.target instanceof Element &&
          (m.target.classList.contains('hl-box-layer') ||
            m.target.closest('.hl-box-layer') !== null),
      )
      if (ours) return
      window.clearTimeout(timer)
      timer = window.setTimeout(bump, 150)
    })
    mo.observe(root, { childList: true, subtree: true, attributes: true })
    window.addEventListener('resize', bump)
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(bump) : null
    ro?.observe(root)
    return () => {
      mo.disconnect()
      window.clearTimeout(timer)
      window.removeEventListener('resize', bump)
      ro?.disconnect()
    }
  }, [rootRef])

  /* ---- the Ctrl+drag draw gesture (owner directive 2026-12-06,
   * superseding the 2026-12-05 toggle — and the 2026-12-06 right-click
   * switch and the 2026-12-04 triple-tap before it). Hold Ctrl (⌘ on a
   * Mac) and press-DRAG anywhere in the pane: the translucent box
   * follows the pointer — no mode, no button, no menu trip. A plain drag
   * (modifier up) is never intercepted, and a press on a committed box
   * is always the box's own gesture (move · resize · click), never a
   * fresh draft. */
  useEffect(() => {
    const root = rootRef.current
    if (!root) return
    const DRAG_MIN = 8

    const onPointerDown = (e: PointerEvent) => {
      setBoxPalette((p) => (p ? null : p))
      /* THE gesture: the modifier IS the mode (owner directive
       * 2026-12-06: “when i press ctrl and drag then it should highlite”) */
      if (!(e.ctrlKey || e.metaKey)) return
      if (armRef.current) return // second finger while drawing — ignored
      /* a press on a committed box is a move/resize/click gesture of the
       * box itself — it must never start laying a fresh draft */
      if (e.target instanceof Element && e.target.closest('.hl-box')) return
      if (e.pointerType === 'mouse' && e.button !== 0) return
      /* cancel the press's native default — the text selection it would
       * start and the image/link drag that would steal the gesture both
       * die here, so the Ctrl-drag owns the pointer */
      if (e.cancelable) e.preventDefault()
      armRef.current = { x: e.clientX, y: e.clientY, drawing: false, pointerId: e.pointerId }
      try {
        root.setPointerCapture(e.pointerId)
      } catch {
        /* capture is best-effort — the move/up listeners still work */
      }
    }

    const onPointerMove = (e: PointerEvent) => {
      const arm = armRef.current
      if (!arm || e.pointerId !== arm.pointerId) return
      if (!arm.drawing) {
        if (Math.hypot(e.clientX - arm.x, e.clientY - arm.y) < DRAG_MIN) return
        arm.drawing = true
        /* the drag is real: retire any native selection and freeze
         * selection while drawing */
        window.getSelection()?.removeAllRanges()
        root.classList.add('hl-box-drawing')
        setToolbar(null)
      }
      if (e.cancelable) e.preventDefault()
      const rect = root.getBoundingClientRect()
      const clamp0 = (v: number, max: number) => Math.max(0, Math.min(v, max))
      const sx = clamp0(Math.min(arm.x, e.clientX) - rect.left, rect.width)
      const sy = clamp0(Math.min(arm.y, e.clientY) - rect.top, rect.height)
      const ex = clamp0(Math.max(arm.x, e.clientX) - rect.left, rect.width)
      const ey = clamp0(Math.max(arm.y, e.clientY) - rect.top, rect.height)
      setDraft({ l: sx, t: sy, w: ex - sx, h: ey - sy })
    }

    /* pointer events cannot stop touch scrolling — a non-passive touchmove
     * listener does, only while a drag (draw, box-move or box-resize) is
     * live */
    const onTouchMove = (e: TouchEvent) => {
      if (
        (armRef.current?.drawing || boxDragRef.current?.moved || boxResizeRef.current?.moved) &&
        e.cancelable
      )
        e.preventDefault()
    }

    const onPointerUp = (e: PointerEvent) => {
      const arm = armRef.current
      if (!arm || e.pointerId !== arm.pointerId) return
      armRef.current = null
      root.classList.remove('hl-box-drawing')
      if (arm.drawing) lastDrawEndRef.current = performance.now()
      try {
        root.releasePointerCapture(e.pointerId)
      } catch {
        /* already released */
      }
      if (!arm.drawing) {
        setDraft(null) // a tap, not a draw — nothing happens
        return
      }
      setDraft(null)
      const rect = root.getBoundingClientRect()
      const clamp0 = (v: number, max: number) => Math.max(0, Math.min(v, max))
      const x1 = clamp0(Math.min(arm.x, e.clientX) - rect.left, rect.width)
      const y1 = clamp0(Math.min(arm.y, e.clientY) - rect.top, rect.height)
      const x2 = clamp0(Math.max(arm.x, e.clientX) - rect.left, rect.width)
      const y2 = clamp0(Math.max(arm.y, e.clientY) - rect.top, rect.height)
      const w = x2 - x1
      const h = y2 - y1
      if (w < 12 || h < 12) return // a flick, not a box — nothing committed
      const hit = blockAt(root, arm.x, arm.y) ?? blockAt(root, e.clientX, e.clientY)
      if (!hit) return
      const br = hit.el.getBoundingClientRect()
      const boxTopClient = rect.top + y1
      setBoxPalette({
        x: Math.min(Math.max(rect.left + x1 + w / 2, 120), window.innerWidth - 120),
        y: boxTopClient,
        below: boxTopClient < 72,
        geom: {
          block: hit.index,
          x: (rect.left + x1 - br.left) / Math.max(1, br.width),
          y: (rect.top + y1 - br.top) / Math.max(1, br.height),
          w: w / Math.max(1, br.width),
          h: h / Math.max(1, br.height),
        },
        label: blockLabel(hit.el),
      })
    }

    const onPointerCancel = (e: PointerEvent) => {
      const arm = armRef.current
      if (!arm || e.pointerId !== arm.pointerId) return
      armRef.current = null
      root.classList.remove('hl-box-drawing')
      if (arm.drawing) lastDrawEndRef.current = performance.now()
      setDraft(null)
    }

    /* belt to the press-cancel braces: a browser that still raises a
     * native dragstart under a modifier-drag gets it cancelled while a
     * Ctrl-draw is armed, so the image/link ghost never steals the box */
    const onDragStart = (e: DragEvent) => {
      if (armRef.current && e.cancelable) e.preventDefault()
    }

    root.addEventListener('pointerdown', onPointerDown)
    root.addEventListener('pointermove', onPointerMove)
    root.addEventListener('pointerup', onPointerUp)
    root.addEventListener('pointercancel', onPointerCancel)
    root.addEventListener('touchmove', onTouchMove, { passive: false })
    root.addEventListener('dragstart', onDragStart)
    return () => {
      root.removeEventListener('pointerdown', onPointerDown)
      root.removeEventListener('pointermove', onPointerMove)
      root.removeEventListener('pointerup', onPointerUp)
      root.removeEventListener('pointercancel', onPointerCancel)
      root.removeEventListener('touchmove', onTouchMove)
      root.removeEventListener('dragstart', onDragStart)
      root.classList.remove('hl-box-drawing')
    }
  }, [rootRef])

  /* while Ctrl (or ⌘) is HELD the pane wears its drawing-surface cursor —
   * the crosshair that promises a drag will frame a box (owner directive
   * 2026-12-06). Not a mode: the class tracks the modifier key, keydown
   * to keyup, and the pane's text stays selectable the whole time (a
   * Ctrl+A select-all must keep working — selection during a real draw
   * is killed by the press-cancel + .hl-box-drawing, not by this class) */
  useEffect(() => {
    const root = rootRef.current
    if (!root) return
    const arm = (e: KeyboardEvent) => {
      if (e.key === 'Control' || e.key === 'Meta') root.classList.add('hl-box-armed')
    }
    const disarm = (e: KeyboardEvent) => {
      if (e.key === 'Control' || e.key === 'Meta') root.classList.remove('hl-box-armed')
    }
    const clear = () => root.classList.remove('hl-box-armed')
    window.addEventListener('keydown', arm)
    window.addEventListener('keyup', disarm)
    window.addEventListener('blur', clear)
    return () => {
      window.removeEventListener('keydown', arm)
      window.removeEventListener('keyup', disarm)
      window.removeEventListener('blur', clear)
      clear()
    }
  }, [rootRef])

  /* Escape cancels a live Ctrl-draw draft (there is no mode to exit any
   * more — the modifier key IS the mode) */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape' || !armRef.current) return
      armRef.current = null
      setDraft(null)
      rootRef.current?.classList.remove('hl-box-drawing')
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [rootRef])

  /* ---- the right-click menu of a committed box (owner directive
   * 2026-12-06, re-scoped by the Ctrl+drag follow-up: the activation
   * rows are gone with the mode; the erase row stays). A contextmenu ON
   * a committed box opens our small menu AT THE CURSOR; anywhere else the
   * browser's native menu is back. A live gesture (draw, move, resize)
   * owns the pointer and gets no menu at all — and neither does the
   * contextmenu macOS fires on Ctrl-mouseup right after a draw. */
  useEffect(() => {
    const root = rootRef.current
    if (!root) return
    const onContextMenu = (e: MouseEvent) => {
      if (armRef.current || boxDragRef.current || boxResizeRef.current) {
        e.preventDefault() // mid-gesture — no menu, native or ours
        return
      }
      /* macOS maps Ctrl+click to right-click, so a contextmenu can fire
       * milliseconds after a Ctrl-draw's pointerup — the draw was the
       * intent, no menu may ride its tail */
      if (performance.now() - lastDrawEndRef.current < 400) {
        e.preventDefault()
        return
      }
      const t = e.target as Element | null
      const boxEl = t?.closest?.('[data-hl-box-id]')
      if (!boxEl) {
        setBoxMenu(null) // not a box — the native menu takes the pane
        return
      }
      e.preventDefault()
      setToolbar(null)
      setPopover(null)
      setBoxPalette(null)
      setBoxMenu({
        x: e.clientX,
        y: e.clientY,
        boxId: boxEl.getAttribute('data-hl-box-id') ?? undefined,
      })
    }
    root.addEventListener('contextmenu', onContextMenu)
    return () => root.removeEventListener('contextmenu', onContextMenu)
  }, [rootRef])

  /* close the context menu: outside pointerdown, Escape, scroll (only when
   * the page actually moved — the position-aware guard every floater here
   * carries, because scroll events fire async), resize */
  useEffect(() => {
    if (!boxMenu) return
    const y0 = window.scrollY
    const onPointerDown = (e: PointerEvent) => {
      if (boxMenuRef.current && !boxMenuRef.current.contains(e.target as Node)) setBoxMenu(null)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setBoxMenu(null)
    }
    const onClose = () => {
      if (Math.abs(window.scrollY - y0) < 0.5) return
      setBoxMenu(null)
    }
    document.addEventListener('pointerdown', onPointerDown, true)
    document.addEventListener('keydown', onKey)
    window.addEventListener('scroll', onClose, { passive: true, capture: true })
    window.addEventListener('resize', onClose)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown, true)
      document.removeEventListener('keydown', onKey)
      window.removeEventListener('scroll', onClose, { capture: true })
      window.removeEventListener('resize', onClose)
    }
  }, [boxMenu])

  /* the just-committed box keeps its handles for ~3 s (owner directive
   * 2026-12-06) — then they retire to the hover/popover path as before */
  useEffect(() => {
    if (!freshBox) return
    const t = window.setTimeout(() => setFreshBox(null), 3000)
    return () => window.clearTimeout(t)
  }, [freshBox])

  /* selection toolbar — follows the live selection inside the pane */
  useEffect(() => {
    if (typeof document === 'undefined') return
    const onSelectionChange = () => {
      /* while a box is being drawn there is nothing to select — any stray
       * native selection (desktop triple-click residue) is dissolved */
      if (armRef.current?.drawing) {
        window.getSelection()?.removeAllRanges()
        setToolbar(null)
        return
      }
      const sel = window.getSelection()
      if (!sel || sel.isCollapsed) {
        setToolbar(null)
        return
      }
      const anchor = selectionAnchor(rootRef.current)
      if (!anchor) {
        setToolbar(null)
        return
      }
      /* which of this lesson's highlights does the selection touch? read the
       * store via getState() so the freshest highlights are always used
       * (range intersection on the same host, partial overlaps included —
       * text highlights only; boxes are geometric, never selection-touched) */
      const now = lessonHighlights(useHighlightStore.getState(), lessonId)
      const overlapping = Object.values(now)
        .filter(isText)
        .filter((h) => h.host === anchor.host && h.start < anchor.end && h.end > anchor.start)
        .map((h) => h.id)
      const rect = sel.getRangeAt(0).getBoundingClientRect()
      setToolbar({
        x: Math.min(Math.max(rect.left + rect.width / 2, 120), window.innerWidth - 120),
        y: rect.top,
        below: rect.top < 72,
        anchor,
        overlapping,
      })
    }
    document.addEventListener('selectionchange', onSelectionChange)
    return () => document.removeEventListener('selectionchange', onSelectionChange)
  }, [rootRef, lessonId])

  /* clicking an existing highlight (without selecting) opens its popover */
  useEffect(() => {
    const root = rootRef.current
    if (!root) return
    const onClick = (e: MouseEvent) => {
      const target = e.target as Element | null
      const mark = target?.closest?.('mark[data-hl-id]')
      if (!(mark instanceof HTMLElement)) {
        setPopover(null)
        return
      }
      const sel = window.getSelection()
      if (sel && !sel.isCollapsed) return // user is selecting, not clicking
      const rect = mark.getBoundingClientRect()
      setPopover({
        id: mark.dataset.hlId ?? '',
        x: Math.min(Math.max(rect.left, 180), window.innerWidth - 180),
        y: rect.top,
        below: rect.top < 220,
      })
    }
    root.addEventListener('click', onClick)
    return () => root.removeEventListener('click', onClick)
  }, [rootRef, lessonId])

  /* close popover: outside pointerdown, Escape, scroll, resize — but a
   * scroll only closes it when the page actually MOVED: scroll events fire
   * asynchronously, so a scroll that was already in flight when the popover
   * opened (its stale event arriving milliseconds later) must not eat the
   * fresh popover */
  useEffect(() => {
    if (!popover) return
    const y0 = window.scrollY
    const onPointerDown = (e: PointerEvent) => {
      if (popoverRef.current && !popoverRef.current.contains(e.target as Node)) setPopover(null)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPopover(null)
    }
    const onClose = () => {
      if (Math.abs(window.scrollY - y0) < 0.5) return
      setPopover(null)
    }
    document.addEventListener('pointerdown', onPointerDown, true)
    document.addEventListener('keydown', onKey)
    window.addEventListener('scroll', onClose, { passive: true, capture: true })
    window.addEventListener('resize', onClose)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown, true)
      document.removeEventListener('keydown', onKey)
      window.removeEventListener('scroll', onClose, { capture: true })
      window.removeEventListener('resize', onClose)
    }
  }, [popover])

  /* close the floating toolbar on scroll/resize (stale coordinates) — a
   * scroll closes it only when the page actually moved (see the popover
   * note: scroll events fire async and a stale in-flight one must not eat
   * the fresh toolbar) */
  useEffect(() => {
    if (!toolbar) return
    const y0 = window.scrollY
    const onClose = () => {
      if (Math.abs(window.scrollY - y0) < 0.5) return
      setToolbar(null)
    }
    window.addEventListener('scroll', onClose, { passive: true, capture: true })
    window.addEventListener('resize', onClose)
    return () => {
      window.removeEventListener('scroll', onClose, { capture: true })
      window.removeEventListener('resize', onClose)
    }
  }, [toolbar])

  /* close the box-draft palette on scroll/resize too (stale coordinates) —
   * same position-aware guard: the gesture's own scrollIntoView fires its
   * scroll event asynchronously, often milliseconds AFTER the palette
   * mounts, and must not close the palette the reader just earned */
  useEffect(() => {
    if (!boxPalette) return
    const y0 = window.scrollY
    const onClose = () => {
      if (Math.abs(window.scrollY - y0) < 0.5) return
      setBoxPalette(null)
    }
    window.addEventListener('scroll', onClose, { passive: true, capture: true })
    window.addEventListener('resize', onClose)
    return () => {
      window.removeEventListener('scroll', onClose, { capture: true })
      window.removeEventListener('resize', onClose)
    }
  }, [boxPalette])

  const applyColor = useCallback(
    (color: string) => {
      if (!toolbar) return
      add({
        kind: 'text',
        lessonId,
        host: toolbar.anchor.host,
        start: toolbar.anchor.start,
        end: toolbar.anchor.end,
        text: toolbar.anchor.text,
        color: color as Highlight['color'],
      })
      const sel = window.getSelection()
      sel?.removeAllRanges()
      setToolbar(null)
    },
    [add, lessonId, toolbar],
  )

  /* commit the just-drawn box in the chosen colour — the box-draft
   * palette's counterpart of applyColor (owner directive 2026-12-04).
   * The fresh id lights the box's resize handles for ~3 s (owner directive
   * 2026-12-06) — “after i highlite using box i should be able to resize
   * the box” is visible on screen the moment the ink lands */
  const applyBoxColor = useCallback(
    (color: HighlightColor) => {
      if (!boxPalette) return
      const id = add({ kind: 'box', lessonId, color, label: boxPalette.label, ...boxPalette.geom })
      setFreshBox(id)
      setBoxPalette(null)
    },
    [add, lessonId, boxPalette],
  )

  /* ---- drag-to-move a committed box: arm on pointer-down, engage past
   * 6 px of travel, commit on pointer-up by re-anchoring to the block
   * under the box's centre (the anchoring a fresh draw gets). Listeners
   * ride the WINDOW — pointer capture is best-effort, and a drag that
   * leaves the box (or the pane) must keep tracking. */
  const beginBoxDrag = useCallback(
    (e: React.PointerEvent<HTMLDivElement>, id: string) => {
      if (boxDragRef.current || boxResizeRef.current) return // one gesture at a time
      if (e.pointerType === 'mouse' && e.button !== 0) return
      const root = rootRef.current
      const p = boxPos[id]
      if (!root || !p) return
      const DRAG_MIN = 6
      const drag = {
        id,
        pointerId: e.pointerId,
        startX: e.clientX,
        startY: e.clientY,
        left: p.left,
        top: p.top,
        width: p.width,
        height: p.height,
        moved: false,
        cleanup: () => {},
      }
      const clamp = (v: number, max: number) => Math.max(0, Math.min(v, Math.max(0, max)))
      const onMove = (ev: PointerEvent) => {
        if (ev.pointerId !== drag.pointerId) return
        const dx = ev.clientX - drag.startX
        const dy = ev.clientY - drag.startY
        if (!drag.moved) {
          if (Math.hypot(dx, dy) < DRAG_MIN) return
          drag.moved = true
          window.getSelection()?.removeAllRanges()
          root.classList.add('hl-box-moving')
          setPopover(null)
          setBoxPalette(null)
        }
        if (ev.cancelable) ev.preventDefault()
        const rr = root.getBoundingClientRect()
        setBoxDrag({
          id,
          mode: 'move',
          left: clamp(drag.left + dx, rr.width - drag.width),
          top: clamp(drag.top + dy, rr.height - drag.height),
          width: drag.width,
          height: drag.height,
        })
      }
      const finish = (ev: PointerEvent) => {
        if (ev.pointerId !== drag.pointerId) return
        detach()
        lastBoxDragEndRef.current = performance.now()
        if (!drag.moved) return // a press without travel — the click opens the popover
        /* commit: re-anchor to the block under the box's centre, the
         * geometry recomputed from the release position (clamped) */
        setBoxDrag(null)
        const rr = root.getBoundingClientRect()
        const dx = ev.clientX - drag.startX
        const dy = ev.clientY - drag.startY
        const left = clamp(drag.left + dx, rr.width - drag.width)
        const top = clamp(drag.top + dy, rr.height - drag.height)
        const hit = blockAt(root, rr.left + left + drag.width / 2, rr.top + top + drag.height / 2)
        if (!hit) return // no block to anchor to — the store keeps the old anchor
        const br = hit.el.getBoundingClientRect()
        moveBox(id, {
          block: hit.index,
          x: (rr.left + left - br.left) / Math.max(1, br.width),
          y: (rr.top + top - br.top) / Math.max(1, br.height),
          w: drag.width / Math.max(1, br.width),
          h: drag.height / Math.max(1, br.height),
          label: blockLabel(hit.el),
        })
      }
      const onCancel = (ev: PointerEvent) => {
        if (ev.pointerId !== drag.pointerId) return
        detach()
        setBoxDrag(null) // the browser claimed the gesture — box stays put
      }
      const detach = () => {
        window.removeEventListener('pointermove', onMove)
        window.removeEventListener('pointerup', finish)
        window.removeEventListener('pointercancel', onCancel)
        root.classList.remove('hl-box-moving')
        boxDragRef.current = null
      }
      drag.cleanup = detach
      boxDragRef.current = drag
      window.addEventListener('pointermove', onMove)
      window.addEventListener('pointerup', finish)
      window.addEventListener('pointercancel', onCancel)
      try {
        e.currentTarget.setPointerCapture(e.pointerId)
      } catch {
        /* capture is best-effort — the window listeners do the work */
      }
    },
    [boxPos, moveBox, rootRef],
  )

  /* ---- drag-a-handle-to-RESIZE a committed box (owner directive
   * 2026-12-05: “i also want to be able to resize the box”). A handle
   *  press arms the gesture (and stops the box's own move-drag); ≥3 px of
   * travel engages it. The dragged edge(s) follow the pointer — the
   * opposite edge stays put — clamped to the pane with a 16 px size floor;
   * pointer-up re-anchors to the block under the box's centre, exactly
   * like a move. Listeners ride the WINDOW for the same reason. */
  const beginBoxResize = useCallback(
    (e: React.PointerEvent<HTMLSpanElement>, id: string, handle: BoxHandle) => {
      e.stopPropagation() // the box's own move gesture must not start
      if (boxDragRef.current || boxResizeRef.current) return // one gesture at a time
      if (e.pointerType === 'mouse' && e.button !== 0) return
      const root = rootRef.current
      const p = boxPos[id]
      if (!root || !p) return
      const MIN = 16
      const g = {
        id,
        handle,
        pointerId: e.pointerId,
        startX: e.clientX,
        startY: e.clientY,
        left: p.left,
        top: p.top,
        width: p.width,
        height: p.height,
        moved: false,
        cleanup: () => {},
      }
      /* the pure per-handle geometry: original edges + pointer delta, each
       * dragged edge clamped to the pane, the size never below MIN px */
      const geom = (dx: number, dy: number) => {
        const rr = root.getBoundingClientRect()
        let { left, top, width, height } = g
        if (handle.includes('e'))
          width = Math.min(Math.max(g.width + dx, MIN), Math.max(MIN, rr.width - g.left))
        if (handle.includes('w')) {
          left = Math.min(Math.max(g.left + dx, 0), g.left + g.width - MIN)
          width = g.left + g.width - left
        }
        if (handle.includes('s'))
          height = Math.min(Math.max(g.height + dy, MIN), Math.max(MIN, rr.height - g.top))
        if (handle.includes('n')) {
          top = Math.min(Math.max(g.top + dy, 0), g.top + g.height - MIN)
          height = g.top + g.height - top
        }
        return { left, top, width, height }
      }
      const onMove = (ev: PointerEvent) => {
        if (ev.pointerId !== g.pointerId) return
        const dx = ev.clientX - g.startX
        const dy = ev.clientY - g.startY
        if (!g.moved) {
          if (Math.hypot(dx, dy) < 3) return
          g.moved = true
          window.getSelection()?.removeAllRanges()
          root.classList.add('hl-box-moving')
          setPopover(null)
          setBoxPalette(null)
        }
        if (ev.cancelable) ev.preventDefault()
        setBoxDrag({ id, mode: 'resize', ...geom(dx, dy) })
      }
      const finish = (ev: PointerEvent) => {
        if (ev.pointerId !== g.pointerId) return
        detach()
        lastBoxDragEndRef.current = performance.now()
        if (!g.moved) return // a tap on a handle — the box's click (popover) takes it
        /* commit: re-anchor to the block under the resized box's centre,
         * the same anchoring a move gets */
        setBoxDrag(null)
        const q = geom(ev.clientX - g.startX, ev.clientY - g.startY)
        const rr = root.getBoundingClientRect()
        const hit = blockAt(root, rr.left + q.left + q.width / 2, rr.top + q.top + q.height / 2)
        if (!hit) return // no block to anchor to — the store keeps the old geometry
        const br = hit.el.getBoundingClientRect()
        moveBox(id, {
          block: hit.index,
          x: (rr.left + q.left - br.left) / Math.max(1, br.width),
          y: (rr.top + q.top - br.top) / Math.max(1, br.height),
          w: q.width / Math.max(1, br.width),
          h: q.height / Math.max(1, br.height),
          label: blockLabel(hit.el),
        })
      }
      const onCancel = (ev: PointerEvent) => {
        if (ev.pointerId !== g.pointerId) return
        detach()
        setBoxDrag(null) // the browser claimed the gesture — box keeps its size
      }
      const detach = () => {
        window.removeEventListener('pointermove', onMove)
        window.removeEventListener('pointerup', finish)
        window.removeEventListener('pointercancel', onCancel)
        root.classList.remove('hl-box-moving')
        boxResizeRef.current = null
      }
      g.cleanup = detach
      boxResizeRef.current = g
      window.addEventListener('pointermove', onMove)
      window.addEventListener('pointerup', finish)
      window.addEventListener('pointercancel', onCancel)
      try {
        e.currentTarget.setPointerCapture(e.pointerId)
      } catch {
        /* capture is best-effort — the window listeners do the work */
      }
    },
    [boxPos, moveBox, rootRef],
  )

  /* a drag left live by an unmount (navigating mid-drag) must not leak
   * its window listeners or the pane's moving class */
  useEffect(
    () => () => {
      boxDragRef.current?.cleanup()
      boxResizeRef.current?.cleanup()
    },
    [],
  )

  /* undo — erase every highlight the current selection sits on, straight
   * from the colour palette (the owner's “undo the selected highlight”) */
  const undoSelection = useCallback(() => {
    if (!toolbar || toolbar.overlapping.length === 0) return
    toolbar.overlapping.forEach((id) => remove(id))
    const sel = window.getSelection()
    sel?.removeAllRanges()
    setToolbar(null)
  }, [remove, toolbar])

  const hl = popover ? hls[popover.id] : undefined

  return (
    <>
      {/* box highlights — a translucent overlay INSIDE the reading pane:
       *  the live drag preview + every committed box (click one → popover) */}
      {host &&
        createPortal(
          <div className="hl-box-layer">
            {draft && (
              <div
                className="hl-box-draft"
                style={{ left: draft.l, top: draft.t, width: draft.w, height: draft.h }}
              />
            )}
            {boxes.map((b) => {
              const p = boxPos[b.id]
              if (!p) return null
              const live = boxDrag?.id === b.id ? boxDrag : null
              const d = live ?? p
              /* the open popover keeps a box "selected" — the touch path to
               * its resize handles (hover is the mouse path); a just-committed
               * box shows them too for ~3 s (owner directive 2026-12-06) */
              const active = popover?.id === b.id
              const fresh = freshBox === b.id
              return (
                <div
                  key={b.id}
                  className={`hl-box hl-${b.color}${
                    live
                      ? live.mode === 'move'
                        ? ' hl-box-dragging'
                        : ' hl-box-resizing'
                      : ''
                  }${active ? ' hl-box-active' : ''}${fresh ? ' hl-box-fresh' : ''}`}
                  data-hl-box-id={b.id}
                  role="button"
                  tabIndex={0}
                  aria-label={`Box highlight: ${b.label}`}
                  title={`${b.label} — drag to move; drag a corner or edge to resize; click to recolour, note or erase`}
                  style={{ left: d.left, top: d.top, width: d.width, height: d.height }}
                  onPointerDown={(e) => beginBoxDrag(e, b.id)}
                  onClick={(e) => {
                    e.stopPropagation()
                    /* the click a browser fires right after a move/resize
                     * drag must not pop the popover — the drag was the intent */
                    if (performance.now() - lastBoxDragEndRef.current < 400) return
                    const sel = window.getSelection()
                    if (sel && !sel.isCollapsed) return // user is selecting
                    const r = e.currentTarget.getBoundingClientRect()
                    setBoxPalette(null)
                    setPopover({
                      id: b.id,
                      x: Math.min(Math.max(r.left + r.width / 2, 180), window.innerWidth - 180),
                      y: r.top,
                      below: r.top < 220,
                    })
                  }}
                  onKeyDown={(e) => {
                    if (e.key !== 'Enter' && e.key !== ' ') return
                    e.preventDefault()
                    const r = e.currentTarget.getBoundingClientRect()
                    setPopover({
                      id: b.id,
                      x: Math.min(Math.max(r.left + r.width / 2, 180), window.innerWidth - 180),
                      y: r.top,
                      below: r.top < 220,
                    })
                  }}
                >
                  {/* the eight resize handles (owner directive 2026-12-05) —
                      visible on hover, while the popover has the box
                      selected, or mid-resize; never intercept a fresh draw
                      (they sit INSIDE .hl-box, which the draw arms skip) */}
                  {BOX_HANDLES.map((h) => (
                    <span
                      key={h}
                      data-handle={h}
                      aria-hidden
                      className={`hl-box-handle hl-h-${h}`}
                      onPointerDown={(e) => beginBoxResize(e, b.id, h)}
                    />
                  ))}
                </div>
              )
            })}
          </div>,
          host,
        )}

      {/* box-draft palette — the same six colours + a discard button, shown
       *  at the freshly drawn box until a colour commits it */}
      {boxPalette && (
        <div
          className="hl-floating"
          role="toolbar"
          aria-label="Box highlighter colours"
          style={{
            left: boxPalette.x,
            top: boxPalette.below ? boxPalette.y + 14 : undefined,
            bottom: boxPalette.below ? undefined : `calc(100vh - ${boxPalette.y - 10}px)`,
            transform: 'translateX(-50%)',
          }}
          onMouseDown={(e) => e.preventDefault()}
        >
          {HIGHLIGHT_COLORS.map((c) => (
            <button
              key={c.id}
              type="button"
              title={`${c.label} box highlighter`}
              aria-label={`Highlight this area in ${c.label}`}
              className="hl-swatch-btn"
              onClick={() => applyBoxColor(c.id)}
            >
              <span className={`hl-swatch hl-${c.id}`} />
            </button>
          ))}
          <span className="hl-toolbar-sep" aria-hidden />
          <button
            type="button"
            className="hl-undo-btn"
            title="Discard this box"
            aria-label="Discard this box"
            onClick={() => setBoxPalette(null)}
          >
            <X className="h-3.5 w-3.5" aria-hidden />
          </button>
        </div>
      )}

      {/* the right-click menu of a committed box (owner directive
       * 2026-12-06, re-scoped by the Ctrl+drag follow-up) — activation
       * lives on the modifier gesture now, so the menu's one row is the
       * cursor-path erase; everywhere else the browser's native menu is
       * back */}
      {boxMenu && (
        <div
          ref={boxMenuRef}
          className="hl-floating hl-boxmenu"
          role="menu"
          aria-label="Box highlight actions"
          onContextMenu={(e) => e.preventDefault()}
          style={{
            left: Math.min(Math.max(boxMenu.x, 10), window.innerWidth - 240),
            top: Math.min(Math.max(boxMenu.y, 10), window.innerHeight - 120),
          }}
        >
          {boxMenu.boxId && (
            <button
              type="button"
              role="menuitem"
              className="hl-boxmenu-item hl-boxmenu-danger"
              onClick={() => {
                remove(boxMenu.boxId as string)
                setBoxMenu(null)
              }}
            >
              <Trash2 className="h-3.5 w-3.5 shrink-0" aria-hidden />
              <span className="flex-1 text-left">Erase this box</span>
            </button>
          )}
        </div>
      )}

      {/* selection palette — six colours + undo for the selected highlight */}
      {toolbar && (
        <div
          className="hl-floating"
          style={{
            left: toolbar.x,
            top: toolbar.below ? toolbar.y + 14 : undefined,
            bottom: toolbar.below ? undefined : `calc(100vh - ${toolbar.y - 10}px)`,
            transform: 'translateX(-50%)',
          }}
          role="toolbar"
          aria-label="Highlighter colours"
          onMouseDown={(e) => e.preventDefault()}
        >
          {HIGHLIGHT_COLORS.map((c) => (
            <button
              key={c.id}
              type="button"
              title={`${c.label} highlighter`}
              aria-label={`Highlight selection in ${c.label}`}
              className="hl-swatch-btn"
              onClick={() => applyColor(c.id)}
            >
              <span className={`hl-swatch hl-${c.id}`} />
            </button>
          ))}
          <span className="hl-toolbar-sep" aria-hidden />
          <button
            type="button"
            className="hl-undo-btn"
            title={
              toolbar.overlapping.length > 0
                ? `Undo — erase the highlight${toolbar.overlapping.length > 1 ? 's' : ''} on the selected text`
                : 'Nothing highlighted in this selection'
            }
            aria-label="Undo selected highlight"
            aria-disabled={toolbar.overlapping.length === 0}
            disabled={toolbar.overlapping.length === 0}
            onClick={undoSelection}
          >
            <Eraser className="h-3.5 w-3.5" aria-hidden />
          </button>
        </div>
      )}

      {/* existing-highlight popover: recolour / note / copy (text) / erase */}
      {popover && hl && (
        <div
          ref={popoverRef}
          className="hl-floating hl-popover"
          style={{
            left: popover.x,
            top: popover.below ? popover.y + 14 : undefined,
            bottom: popover.below ? undefined : `calc(100vh - ${popover.y - 10}px)`,
            transform: 'translateX(-50%)',
          }}
        >
          <div className="flex items-center justify-between gap-2">
            <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
              {hl.kind === 'box' ? (
                <>
                  <SquareDashed className="h-3.5 w-3.5" aria-hidden /> Box highlight
                </>
              ) : (
                'Highlighter'
              )}
            </p>
            <button
              type="button"
              onClick={() => setPopover(null)}
              className="rounded p-0.5 text-muted-foreground hover:text-foreground"
              aria-label="Close"
            >
              <X className="h-3.5 w-3.5" aria-hidden />
            </button>
          </div>
          <p className="mt-1.5 max-w-[280px] text-xs leading-5 text-foreground/85 line-clamp-2">
            {hl.kind === 'box' ? (
              <>
                Box over <span className="font-medium">{hl.label}</span>
              </>
            ) : (
              <>&ldquo;{hl.text}&rdquo;</>
            )}
          </p>
          {hl.kind === 'box' && (
            <p className="mt-1 text-[11px] leading-4 text-muted-foreground">
              Drag to move · drag the corner or edge dots to resize
            </p>
          )}
          <div className="mt-2.5 flex items-center gap-1.5">
            {HIGHLIGHT_COLORS.map((c) => (
              <button
                key={c.id}
                type="button"
                title={`${c.label} highlighter`}
                aria-label={`Recolour highlight in ${c.label}`}
                aria-pressed={hl.color === c.id}
                className="hl-swatch-btn"
                onClick={() => setColor(hl.id, c.id)}
              >
                <span className={`hl-swatch hl-${c.id}`} />
                {hl.color === c.id && (
                  <Check className="absolute h-3 w-3 text-foreground" aria-hidden />
                )}
              </button>
            ))}
          </div>
          <NoteEditor
            initial={hl.note}
            onSave={(note) => {
              useHighlightStore.getState().setNote(hl.id, note)
              setPopover(null)
            }}
          />
          <div className="mt-2 flex items-center gap-1.5 border-t pt-2">
            {hl.kind === 'text' && (
              <button
                type="button"
                className="hl-chipbtn"
                onClick={() => void navigator.clipboard?.writeText(hl.text).catch(() => undefined)}
              >
                <Copy className="h-3.5 w-3.5" aria-hidden /> Copy quote
              </button>
            )}
            <button
              type="button"
              className="hl-chipbtn hl-danger"
              onClick={() => {
                remove(hl.id)
                setPopover(null)
              }}
            >
              <Trash2 className="h-3.5 w-3.5" aria-hidden /> Erase highlight
            </button>
          </div>
        </div>
      )}
    </>
  )
}

/* ------------------------------------------------------------------ */
/* Note editor (popover + panel rows share it)                         */
/* ------------------------------------------------------------------ */

function NoteEditor({
  initial,
  onSave,
  compact = false,
}: {
  initial?: string
  onSave: (note: string) => void
  compact?: boolean
}) {
  const [value, setValue] = useState(initial ?? '')
  const [open, setOpen] = useState(false)
  if (!open) {
    return (
      <button
        type="button"
        className={`hl-chipbtn ${compact ? 'mt-1' : 'mt-2'}`}
        onClick={() => setOpen(true)}
      >
        <Pencil className="h-3.5 w-3.5" aria-hidden /> {initial ? 'Edit note' : 'Add note'}
      </button>
    )
  }
  return (
    <div className={`flex items-end gap-1.5 ${compact ? 'mt-1' : 'mt-2'}`}>
      <textarea
        autoFocus
        rows={2}
        value={value}
        placeholder="Your private note…"
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Escape') setOpen(false)
          if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
            onSave(value)
            setOpen(false)
          }
        }}
        className="min-w-0 flex-1 rounded-md border bg-background px-2.5 py-1.5 text-xs leading-5 outline-none focus-visible:ring-1 focus-visible:ring-ring"
      />
      <Button size="sm" className="h-7 px-2.5 text-xs" onClick={() => { onSave(value); setOpen(false) }}>
        Save
      </Button>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Highlights panel — the lesson footer list                           */
/* ------------------------------------------------------------------ */

/** unified panel order: text highlights by their host's block order,
 * box highlights by their anchor block (they interleave in reading
 * order, one list for both kinds — owner directive 2026-12-04) */
const orderKey = (h: Highlight): [number, string, number] => {
  if (h.kind === 'box') return [h.block, '', h.y]
  const m = /^(\d+)/.exec(h.host)
  return [m ? Number(m[1]) : 9999, h.host, h.start]
}

export function HighlightsPanel({
  lessonId,
  rootRef,
}: {
  lessonId: string
  rootRef: React.RefObject<HTMLElement | null>
}) {
  const hls = useHighlightStore((s) => lessonHighlights(s, lessonId))
  const list = useMemo(() => Object.values(hls), [hls])
  const remove = useHighlightStore((s) => s.remove)
  const setNote = useHighlightStore((s) => s.setNote)
  const clearLesson = useHighlightStore((s) => s.clearLesson)
  const [confirmClear, setConfirmClear] = useState(false)
  const [copied, setCopied] = useState(false)
  const [rowFlash, setRowFlash] = useState<string | null>(null)

  useEffect(() => {
    if (!confirmClear) return
    const t = window.setTimeout(() => setConfirmClear(false), 3200)
    return () => window.clearTimeout(t)
  }, [confirmClear])

  useEffect(() => {
    if (!copied) return
    const t = window.setTimeout(() => setCopied(false), 2200)
    return () => window.clearTimeout(t)
  }, [copied])

  const sorted = useMemo(() => [...list].sort((a, b) => {
    const [ai, ah, as] = orderKey(a)
    const [bi, bh, bs] = orderKey(b)
    return ai - bi || ah.localeCompare(bh) || as - bs
  }), [list])

  const copyAll = async () => {
    if (!sorted.length) return
    const text = sorted
      .map((h) =>
        h.kind === 'box'
          ? `[box highlight — ${h.label}]${h.note ? `\n    note: ${h.note}` : ''}`
          : `${h.text}${h.note ? `\n    note: ${h.note}` : ''}`,
      )
      .join('\n\n')
    await navigator.clipboard?.writeText(text).catch(() => undefined)
    setCopied(true)
  }

  const jump = (h: Highlight) => {
    if (h.kind === 'box') {
      const el = rootRef.current?.querySelector(`[data-hl-box-id="${h.id}"]`)
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' })
        el.classList.add('hl-box-flash')
        window.setTimeout(() => el.classList.remove('hl-box-flash'), 2600)
        return
      }
      setRowFlash(h.id) // box dormant (content edited) — flash the row
      window.setTimeout(() => setRowFlash(null), 2600)
      return
    }
    const ok = flashMark(rootRef.current, h.id)
    if (!ok) setRowFlash(h.id) // mark inside collapsed content — flash the row
    window.setTimeout(() => setRowFlash(null), 2600)
  }

  if (list.length === 0) {
    return (
      <p className="flex items-center gap-2 rounded-lg border border-dashed px-4 py-2.5 text-xs text-muted-foreground">
        <Highlighter className="h-3.5 w-3.5 shrink-0" aria-hidden />
        Select text (double-tap and drag) to highlight it — or hold Ctrl (⌘) and drag to frame
        anything in a translucent box: paragraphs, figures, images. Boxes move by dragging,
        resize by their corner and edge dots. Six colours, private notes, all saved on this
        device.
      </p>
    )
  }

  return (
    <div className="rounded-lg border bg-card">
      <Collapsible defaultOpen={false}>
        <div className="flex flex-wrap items-center gap-2 px-4 py-2.5">
          <CollapsibleTrigger className="group flex items-center gap-2 text-sm font-semibold">
            <Highlighter className="h-4 w-4 text-primary" aria-hidden />
            Highlights
            <Badge variant="secondary" className="font-normal tabular-nums">
              {list.length}
            </Badge>
            <span className="text-[11px] font-medium text-muted-foreground transition-transform group-data-[state=open]:rotate-180">
              ▾
            </span>
          </CollapsibleTrigger>
          <div className="ml-auto flex items-center gap-2">
            <button type="button" className="hl-chipbtn" onClick={() => void copyAll()}>
              <Copy className="h-3.5 w-3.5" aria-hidden /> {copied ? 'Copied!' : 'Copy all'}
            </button>
            {confirmClear ? (
              <button
                type="button"
                className="hl-chipbtn hl-danger"
                onClick={() => {
                  clearLesson(lessonId)
                  setConfirmClear(false)
                }}
              >
                Click again to erase all
              </button>
            ) : (
              <button
                type="button"
                className="hl-chipbtn"
                onClick={() => setConfirmClear(true)}
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden /> Clear all
              </button>
            )}
          </div>
        </div>
        <CollapsibleContent>
          <ul className="divide-y divide-border/70 border-t px-4 py-2">
            {sorted.map((h) => (
              <li
                key={h.id}
                className={`flex items-start gap-3 py-2.5 transition-colors ${
                  rowFlash === h.id ? 'rounded-md bg-primary/15' : ''
                }`}
              >
                <button
                  type="button"
                  aria-label="Jump to this highlight"
                  title="Jump to this highlight"
                  className="mt-0.5 shrink-0 rounded p-1 transition-colors hover:bg-accent"
                  onClick={() => jump(h)}
                >
                  <ColorDot color={h.color} />
                </button>
                <div className="min-w-0 flex-1">
                  <p className="text-xs leading-5 text-foreground/85 line-clamp-2">
                    {h.kind === 'box' ? (
                      <>
                        <span className="mr-1 inline-flex items-center gap-1 rounded border px-1 py-px text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">
                          <SquareDashed className="h-3 w-3" aria-hidden /> Box
                        </span>
                        {h.label}
                      </>
                    ) : (
                      h.text
                    )}
                  </p>
                  {h.note && (
                    <p className="mt-0.5 text-xs italic leading-5 text-muted-foreground">
                      {h.note}
                    </p>
                  )}
                  <div className="mt-1 flex items-center gap-1.5">
                    <button
                      type="button"
                      className="hl-chipbtn"
                      onClick={() => jump(h)}
                      title="Jump to this highlight"
                    >
                      <LocateFixed className="h-3.5 w-3.5" aria-hidden /> Jump
                    </button>
                    <button
                      type="button"
                      className="hl-chipbtn"
                      onClick={() => remove(h.id)}
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden /> Erase
                    </button>
                    <span className="ml-auto">
                      <NoteEditor
                        compact
                        initial={h.note}
                        onSave={(note) => setNote(h.id, note)}
                      />
                    </span>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </CollapsibleContent>
      </Collapsible>
    </div>
  )
}

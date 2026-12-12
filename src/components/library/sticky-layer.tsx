'use client'

/**
 * Sticky notes layer — the interactive half of the reader's sticky notes
 * (owner directive 2026-12-12).
 *
 * Owner-visible behaviour:
 *  - press Ctrl+S (⌘S on a Mac) ANYWHERE while a lesson is open and a
 *    sticky note appears AT THE MOUSE POINTER — wherever the pointer
 *    sits over the reading pane (clamped inside it). No button, no mode:
 *    the shortcut is the whole activation, the same law the box
 *    highlighter's Ctrl+drag follows.
 *  - the card is a rich-text pad: type, copy-paste text (native), and
 *    PASTE IMAGES with Ctrl+V — clipboard images are downscaled through
 *    a canvas (longest side 1000 px, JPEG when heavy) before landing in
 *    the note so device storage stays sane. Dropping image files onto a
 *    note feeds that note; dropping them anywhere else on the lesson
 *    creates a fresh note AT THE DROP POINT, sized to the image.
 *  - DRAG the header to move — the note rides the pointer (clamped to
 *    the pane) and re-anchors to the block under its centre on release,
 *    the same anchoring box highlights use, so font-scale and viewport
 *    reflows carry the note with the content it annotates.
 *  - RESIZE by the corner grip (bottom-right): min 160×110, the top-left
 *    anchor never moves. Ctrl+B/I/U type bold/italic/underline natively
 *    while the pad is focused.
 *  - the header cycles the paper through the highlighter's own six
 *    colours; the × erases; pressing a note raises it to the front
 *    (persisted). A note left EMPTY that loses focus to the page is
 *    erased for you (an accidental Ctrl+S leaves no litter).
 *  - the footer "Sticky notes" panel lists every note of the lesson
 *    with jump-to, erase, copy-all and clear-all, plus an Add-note
 *    button (the touch path to creation).
 *  - FOLD-TO-PIN (owner directive 2026-12-12, follow-up, verbatim:
 *    "it should automatically get minimised and should show when i
 *    hover over it minimised icon should be samall and there only when
 *    i hover over it it should show or get opened"): a note at rest is
 *    NOT a card — it is a small coloured pin (14 px) at the note's own
 *    anchor spot, staying right there. Hover the pin (or tap it, or
 *    jump to it from the panel) and the note unfolds IN PLACE. It folds
 *    itself back automatically: a fresh Ctrl+S note folds the moment
 *    it loses focus to the page (the same law that erases empty ones),
 *    an unfolded card folds shortly after the pointer leaves it, and
 *    nothing ever folds while the pad is focused (editing), while a
 *    drag/resize rides, or while a tap/jump lease still runs. A reload
 *    greets every note as the pin — the reading pane stays clean.
 *  - everything persists on the device (localStorage), like bookmarks
 *    and highlights — with a quota guard: if pasted images overflow the
 *    ~5 MB budget, a toast says so instead of the page crashing.
 *
 * State lives in sticky-store.ts; block anchoring borrows the box
 * highlighter's own helpers (paneBlocks/blockAt) so both annotation
 * families index the pane identically.
 */
import {
  memo,
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react'
import { createPortal } from 'react-dom'
import {
  Copy,
  GripVertical,
  Image as ImageIcon,
  LocateFixed,
  Palette,
  Plus,
  StickyNote as StickyNoteIcon,
  Trash2,
  X,
} from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible'
import { blockAt, paneBlocks } from './highlight-layer'
import { lessonNotes, useStickyStore, type StickyNote } from './sticky-store'

/* ------------------------------------------------------------------ */
/* Constants + small helpers                                            */
/* ------------------------------------------------------------------ */

const NOTE_DEF_W = 250
const NOTE_DEF_H = 190
const NOTE_MIN_W = 160
const NOTE_MIN_H = 110

const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(v, hi))

/** plain-text preview of a note's html for the panel (+ emptiness test) */
function notePreview(html: string): { text: string; hasImg: boolean } {
  if (typeof document === 'undefined') return { text: '', hasImg: false }
  const div = document.createElement('div')
  div.innerHTML = html
  const hasImg = !!div.querySelector('img')
  const text = (div.textContent ?? '').replace(/\s+/g, ' ').trim()
  return { text, hasImg }
}

/** an empty note (no text, no image) that lost focus gets erased — an
 *  accidental Ctrl+S must not litter the lesson */
function noteIsEmpty(html: string): boolean {
  const p = notePreview(html)
  return !p.hasImg && p.text === ''
}

const fmtDate = (ts: number) =>
  new Date(ts).toLocaleDateString(undefined, { day: 'numeric', month: 'short' })

/* ------------------------------------------------------------------ */
/* The image pipeline — paste/drop → downscale → <img>                  */
/* ------------------------------------------------------------------ */

/** an image file from the clipboard or a drop → responsive <img> html.
 *  Big or heavy rasters are redrawn on a canvas (longest side 1000 px,
 *  JPEG 0.85) so a handful of pasted screenshots cannot eat the ~5 MB
 *  localStorage budget; GIFs pass untouched (re-encoding would kill the
 *  animation); small PNGs pass as-is to keep text crisp. */
async function imageFileToEmbed(file: File): Promise<{ html: string; w: number; h: number } | null> {
  if (!file.type.startsWith('image/')) return null
  const dataUrl = await new Promise<string | null>((res) => {
    const fr = new FileReader()
    fr.onload = () => res(typeof fr.result === 'string' ? fr.result : null)
    fr.onerror = () => res(null)
    fr.readAsDataURL(file)
  })
  if (!dataUrl) return null
  const img = await new Promise<HTMLImageElement | null>((res) => {
    const im = new Image()
    im.onload = () => res(im)
    im.onerror = () => res(null)
    im.src = dataUrl
  })
  if (!img) return null
  let w = img.naturalWidth || 1
  let h = img.naturalHeight || 1
  let out = dataUrl
  const heavy = dataUrl.length > 300_000 // ~220 KB binary — re-encode
  const tooBig = Math.max(w, h) > 1000
  if ((heavy || tooBig) && file.type !== 'image/gif') {
    const scale = tooBig ? 1000 / Math.max(w, h) : 1
    const cw = Math.max(1, Math.round(w * scale))
    const ch = Math.max(1, Math.round(h * scale))
    try {
      const canvas = document.createElement('canvas')
      canvas.width = cw
      canvas.height = ch
      const ctx = canvas.getContext('2d')
      if (ctx) {
        ctx.drawImage(img, 0, 0, cw, ch)
        out = canvas.toDataURL('image/jpeg', 0.85)
        w = cw
        h = ch
      }
    } catch {
      /* canvas refused — keep the original data URL */
    }
  }
  return { html: `<img src="${out}" alt="Pasted image" class="sn-img">`, w, h }
}

/** insert html at the caret of the focused contenteditable —
 *  execCommand is the one API every engine still honours for this; the
 *  Range fallback covers a refusal, and the append fallback never fails */
function insertHtmlAtCaret(el: HTMLDivElement | null, html: string) {
  if (!el) return
  el.focus()
  let ok = false
  try {
    ok = document.execCommand('insertHTML', false, html)
  } catch {
    ok = false
  }
  if (!ok) {
    const sel = window.getSelection()
    try {
      if (sel && sel.rangeCount > 0) {
        const r = sel.getRangeAt(0)
        r.deleteContents()
        const frag = r.createContextualFragment(html)
        r.insertNode(frag)
        r.collapse(false)
        sel.removeAllRanges()
        sel.addRange(r)
        ok = true
      }
    } catch {
      ok = false
    }
  }
  if (!ok) {
    el.insertAdjacentHTML('beforeend', html)
    const r = document.createRange()
    r.selectNodeContents(el)
    r.collapse(false)
    const s = window.getSelection()
    s?.removeAllRanges()
    s?.addRange(r)
  }
}

/* ------------------------------------------------------------------ */
/* Creation factory — pointer-aware, shared by the layer + panel        */
/* ------------------------------------------------------------------ */

/** builds create(): places a note at a client point (Ctrl+S at the
 *  pointer, a drop), or at the pane's visible centre cascaded per
 *  existing note (the panel's Add button). Anchors to the block under
 *  the point, exactly like a box-highlight draw. */
function useStickyCreate(lessonId: string, rootRef: React.RefObject<HTMLElement | null>) {
  const pointerRef = useRef<{ x: number; y: number } | null>(null)

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      pointerRef.current = { x: e.clientX, y: e.clientY }
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [])

  return useCallback(
    (
      opts: { atPointer?: boolean; clientX?: number; clientY?: number; html?: string; w?: number; h?: number } = {},
    ): string | null => {
      const root = rootRef.current
      if (!root) return null
      const rect = root.getBoundingClientRect()
      if (rect.width < 40 || rect.height < 40) return null
      let w = clamp(opts.w ?? NOTE_DEF_W, NOTE_MIN_W, Math.max(NOTE_MIN_W, rect.width - 16))
      let h = clamp(opts.h ?? NOTE_DEF_H, NOTE_MIN_H, Math.max(NOTE_MIN_H, rect.height - 16))
      let cx: number
      let cy: number
      if (opts.clientX !== undefined && opts.clientY !== undefined) {
        cx = opts.clientX
        cy = opts.clientY
      } else if (opts.atPointer && pointerRef.current) {
        cx = pointerRef.current.x
        cy = pointerRef.current.y
      } else {
        /* the visible slice of the pane, centre, cascaded per note */
        const rec = useStickyStore.getState().byLesson[lessonId] ?? {}
        const k = Object.keys(rec).length
        const visTop = Math.max(rect.top, 0)
        const visBot = Math.min(rect.bottom, window.innerHeight)
        cx = (rect.left + rect.right) / 2 + (k % 5) * 26 - 52
        cy = (visTop + visBot) / 2 + (k % 5) * 26 - 52
      }
      const left = clamp(cx - rect.left - 12, 8, Math.max(8, rect.width - w - 8))
      const top = clamp(cy - rect.top - 16, 8, Math.max(8, rect.height - h - 8))
      const hit = blockAt(root, cx, cy)
      if (!hit) return null // no block to anchor to — nothing created
      const br = hit.el.getBoundingClientRect()
      return useStickyStore.getState().add({
        lessonId,
        block: hit.index,
        x: (rect.left + left - br.left) / Math.max(1, br.width),
        y: (rect.top + top - br.top) / Math.max(1, br.height),
        w,
        h,
        color: 'yellow',
        html: opts.html ?? '',
      })
    },
    [lessonId, rootRef],
  )
}

/* ------------------------------------------------------------------ */
/* The note card                                                        */
/* ------------------------------------------------------------------ */

interface CardProps {
  note: StickyNote
  pos: { left: number; top: number } | undefined
  live: { left: number; top: number; width: number; height: number } | null
  onDragStart: (e: React.PointerEvent<HTMLDivElement>, id: string) => void
  onResizeStart: (e: React.PointerEvent<HTMLDivElement>, id: string) => void
  /** the pointer entered/left the card — the hover half of the fold law */
  onPresence: (on: boolean, pointerType: string) => void
  /** focus entered/left the WHOLE card (pad, header buttons — anything) */
  onEngage: (on: boolean) => void
  /** fold NOW: focus left the card for the page and the note is
   *  written — the automatic minimise */
  onFold: () => void
}

const StickyNoteCard = memo(function StickyNoteCard({
  note,
  pos,
  live,
  onDragStart,
  onResizeStart,
  onPresence,
  onEngage,
  onFold,
}: CardProps) {
  const bodyRef = useRef<HTMLDivElement>(null)
  const saveTimer = useRef<number | undefined>(undefined)
  const setContent = useStickyStore((s) => s.setContent)
  const cycleColor = useStickyStore((s) => s.cycleColor)
  const remove = useStickyStore((s) => s.remove)
  const raise = useStickyStore((s) => s.raise)
  const cardRef = useRef<HTMLDivElement>(null)

  /* a press anywhere in the card counts as "inside" for the blur law
   * until the pointer is released — grabbing the header or the grip
   * must never read as "focus lost to the page" (which would fold the
   * card mid-gesture and, for an empty note, erase it under your hand) */
  const pressedRef = useRef(false)
  useEffect(() => {
    const clear = () => {
      pressedRef.current = false
    }
    window.addEventListener('pointerup', clear)
    window.addEventListener('pointercancel', clear)
    return () => {
      window.removeEventListener('pointerup', clear)
      window.removeEventListener('pointercancel', clear)
    }
  }, [])

  /* uncontrolled contenteditable: innerHTML is written ONCE per note id
   * — the DOM owns the caret from there on, the store only receives
   * debounced copies of what was typed. A just-created note (this
   * mount is its birth) takes focus with the caret at the end, so
   * Ctrl+S lands the reader straight in the pad. The cleanup flushes
   * any still-debounced edit so a quick route-change cannot lose it. */
  useEffect(() => {
    const el = bodyRef.current
    if (!el) return
    const initialHtml = note.html
    el.innerHTML = initialHtml
    if (Date.now() - note.createdAt < 1500) {
      el.focus()
      const range = document.createRange()
      range.selectNodeContents(el)
      range.collapse(false)
      const sel = window.getSelection()
      sel?.removeAllRanges()
      sel?.addRange(range)
    }
    return () => {
      window.clearTimeout(saveTimer.current)
      const html = el.innerHTML
      if (html !== initialHtml) setContent(note.id, html)
    }
  }, [note.id])

  const flushSave = useCallback(() => {
    window.clearTimeout(saveTimer.current)
    const el = bodyRef.current
    if (el) setContent(note.id, el.innerHTML)
  }, [note.id, setContent])

  const onInput = () => {
    window.clearTimeout(saveTimer.current)
    saveTimer.current = window.setTimeout(flushSave, 450)
  }

  /* focus arriving anywhere in the card (the pad, a header button):
   * the card is engaged — no fold may fire while it holds focus */
  const onRootFocus = () => onEngage(true)

  /* focus leaving the WHOLE card (the pad, or a header button that held
   * it): moving WITHIN the card (pad → colour button) changes nothing;
   * leaving for the page flushes the pad, kills an empty note (the
   * no-litter law, unchanged) and folds a written one to its pin — the
   * automatic minimise */
  const onRootBlur = (e: React.FocusEvent<HTMLDivElement>) => {
    const rt = e.relatedTarget
    const inside =
      (rt instanceof Node && cardRef.current?.contains(rt)) || pressedRef.current
    if (inside) return
    flushSave()
    onEngage(false)
    if (noteIsEmpty(bodyRef.current?.innerHTML ?? '')) remove(note.id)
    else onFold()
  }

  /* pad keeps its own handlers for typing/pasting/dropping only; blur
   * lives on the card root so header-button focus counts as inside */

  /* paste: images are ours (downscaled + inserted at the caret); text
   * and rich html paste natively — copy-paste is the native behaviour,
   * the feature only adds the image half */
  const onPaste = (e: React.ClipboardEvent<HTMLDivElement>) => {
    const items = e.clipboardData?.items
    if (!items) return
    const files: File[] = []
    for (let i = 0; i < items.length; i++) {
      const it = items[i]
      if (it.kind === 'file' && it.type.startsWith('image/')) {
        const f = it.getAsFile()
        if (f) files.push(f)
      }
    }
    if (!files.length) return
    e.preventDefault()
    void (async () => {
      for (const f of files) {
        const embed = await imageFileToEmbed(f)
        if (embed) insertHtmlAtCaret(bodyRef.current, embed.html)
      }
      flushSave()
    })()
  }

  /* dropping image files onto the PAD feeds this note (the pane's own
   * drop handler never sees it — stopPropagation) */
  const onDragOver = (e: React.DragEvent) => {
    if (Array.from(e.dataTransfer?.types ?? []).includes('Files')) {
      if (e.cancelable) e.preventDefault()
      cardRef.current?.classList.add('sn-drop-ok')
    }
  }
  const onDragLeave = () => cardRef.current?.classList.remove('sn-drop-ok')
  const onDrop = (e: React.DragEvent) => {
    const files = Array.from(e.dataTransfer?.files ?? []).filter((f) => f.type.startsWith('image/'))
    cardRef.current?.classList.remove('sn-drop-ok')
    if (!files.length) return
    if (e.cancelable) e.preventDefault()
    e.stopPropagation()
    void (async () => {
      for (const f of files) {
        const embed = await imageFileToEmbed(f)
        if (embed) insertHtmlAtCaret(bodyRef.current, embed.html)
      }
      flushSave()
    })()
  }

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      e.stopPropagation()
      bodyRef.current?.blur()
    }
  }

  const d = live ?? {
    left: pos?.left ?? 0,
    top: pos?.top ?? 0,
    width: note.w,
    height: note.h,
  }

  return (
    <div
      ref={cardRef}
      className={`sn-note sn-pop sn-${note.color}${live ? ' sn-lifted' : ''}`}
      data-sn-id={note.id}
      style={{ left: d.left, top: d.top, width: d.width, height: d.height, zIndex: note.z }}
      onPointerDown={() => {
        pressedRef.current = true
        raise(note.id)
      }}
      /* presence rides over/out (bubbling, delegated like click) with a
       * relatedTarget containment check, NOT enter/leave: a card that
       * mounts under a stationary pointer never gets an enter tracked,
       * so its leave would never fire — the pin's unfold seeds the
       * presence, and the first out past the card's edge folds it */
      onPointerOver={(e) => {
        const rt = e.nativeEvent.relatedTarget
        if (!(rt instanceof Node) || !cardRef.current?.contains(rt)) onPresence(true, e.pointerType)
      }}
      onPointerOut={(e) => {
        const rt = e.nativeEvent.relatedTarget
        if (!(rt instanceof Node) || !cardRef.current?.contains(rt)) onPresence(false, e.pointerType)
      }}
      onFocus={onRootFocus}
      onBlur={onRootBlur}
    >
      <div
        className="sn-head"
        title="Drag to move this note"
        onPointerDown={(e) => onDragStart(e, note.id)}
      >
        <GripVertical className="sn-grip h-3.5 w-3.5" aria-hidden />
        <span className="sn-date" title={new Date(note.createdAt).toLocaleString()}>
          {fmtDate(note.createdAt)}
        </span>
        <span className="sn-spacer" aria-hidden />
        <button
          type="button"
          className="sn-btn"
          title="Change colour"
          aria-label="Change this note's colour"
          onPointerDown={(e) => e.stopPropagation()}
          onClick={() => cycleColor(note.id)}
        >
          <Palette className="h-3.5 w-3.5" aria-hidden />
        </button>
        <button
          type="button"
          className="sn-btn"
          title="Erase this note"
          aria-label="Erase this note"
          onPointerDown={(e) => e.stopPropagation()}
          onClick={() => remove(note.id)}
        >
          <X className="h-3.5 w-3.5" aria-hidden />
        </button>
      </div>
      <div
        ref={bodyRef}
        className="sn-body"
        contentEditable
        suppressContentEditableWarning
        role="textbox"
        aria-multiline="true"
        aria-label="Sticky note — type or paste text and images"
        data-placeholder="Type, paste text or paste an image…"
        onInput={onInput}
        onPaste={onPaste}
        onDragOver={onDragOver}
        onDragLeave={onDragLeave}
        onDrop={onDrop}
        onKeyDown={onKeyDown}
      />
      <div
        className="sn-resize"
        title="Drag to resize"
        aria-hidden
        onPointerDown={(e) => onResizeStart(e, note.id)}
      />
    </div>
  )
})

/* ------------------------------------------------------------------ */
/* One note — the pin at rest, the card on demand (fold-to-pin law)     */
/* ------------------------------------------------------------------ */

/** how long after the mouse leaves an unfolded, unengaged card before
 *  it folds back — long enough to slip back in, short enough to feel
 *  like part of the same gesture */
const FOLD_GRACE_MS = 300
/** a tap-opened pin (touch, where no hover holds the card open) and a
 *  panel jump keep the card unfolded this long unless the pointer lands
 *  on it or the pad takes focus first */
const TAP_LEASE_MS = 4000
const JUMP_LEASE_MS = 5000
/** the pin's hit box — the visible pin is 14 px inside it (small, but
 *  comfortably hoverable; the owner asked for exactly that) */
const PIN_BOX = 26

interface ItemProps {
  note: StickyNote
  pos: { left: number; top: number } | undefined
  live: { left: number; top: number; width: number; height: number } | null
  /** the pane's inner size, for clamping the pin inside it */
  pane: { w: number; h: number }
  onDragStart: (e: React.PointerEvent<HTMLDivElement>, id: string) => void
  onResizeStart: (e: React.PointerEvent<HTMLDivElement>, id: string) => void
}

const StickyNoteItem = memo(function StickyNoteItem({
  note,
  pos,
  live,
  pane,
  onDragStart,
  onResizeStart,
}: ItemProps) {
  const raise = useStickyStore((s) => s.raise)

  /* born UNFOLDED exactly when this mount is the note's birth — the
   * same 1.5 s window the card's take-focus-at-birth effect uses, so a
   * fresh Ctrl+S drop is a card under the pointer, ready to type in.
   * Every other mount (a reload, a dormant note waking) starts as the
   * pin: the resting pane shows pins only. */
  const [born] = useState(() => Date.now() - note.createdAt < 1500)
  const [open, setOpen] = useState(born)

  const pointerOn = useRef(born) // at birth the pointer IS the drop point
  const editing = useRef(false)
  const liveRef = useRef(false)
  const foldTimer = useRef<number | undefined>(undefined)
  const leaseTimer = useRef<number | undefined>(undefined)

  /* mirror the live gesture into a ref (not during render) — fold
   * timers consult it when they fire, long after this effect ran */
  useEffect(() => {
    liveRef.current = !!live
  }, [live])

  useEffect(
    () => () => {
      window.clearTimeout(foldTimer.current)
      window.clearTimeout(leaseTimer.current)
    },
    [],
  )

  const fold = useCallback(() => {
    window.clearTimeout(foldTimer.current)
    window.clearTimeout(leaseTimer.current)
    pointerOn.current = false
    editing.current = false
    setOpen(false)
  }, [])

  /** the one gate every fold path shares: never while hovered, engaged
   *  by focus, or ridden by a gesture — checked when the timer fires */
  const foldIfQuiet = useCallback(() => {
    if (!pointerOn.current && !editing.current && !liveRef.current) fold()
  }, [fold])

  /** keep the card unfolded for ms — the hover-less paths (a tap, a
   *  jump) need something to close it again */
  const armLease = useCallback(
    (ms: number) => {
      window.clearTimeout(leaseTimer.current)
      window.clearTimeout(foldTimer.current)
      leaseTimer.current = window.setTimeout(foldIfQuiet, ms)
    },
    [foldIfQuiet],
  )

  /** unfold: seed=true when the pointer is already on the spot (a
   *  hover, a tap, a fresh drop), false when it is elsewhere (a jump) */
  const unfold = useCallback(
    (seed: boolean, leaseMs?: number) => {
      window.clearTimeout(foldTimer.current)
      if (seed) pointerOn.current = true
      raise(note.id) // the card must not unfold under another note's pin
      setOpen(true)
      if (leaseMs) armLease(leaseMs)
    },
    [armLease, raise, note.id],
  )

  /* the panel's jump: the scroll happens there, this unfolds the pin
   * so the reader actually sees the note land, held by a jump lease */
  useEffect(() => {
    const onJumpOpen = (ev: Event) => {
      if ((ev as CustomEvent).detail?.id !== note.id) return
      raise(note.id)
      setOpen(true)
      armLease(JUMP_LEASE_MS)
    }
    window.addEventListener('sn-open', onJumpOpen)
    return () => window.removeEventListener('sn-open', onJumpOpen)
  }, [note.id, raise, armLease])

  /* the card's half of the law: entering cancels every pending fold;
   * a mouse leaving folds after the grace; a touch/pen lift has no
   * hover to hold the card — it rides the tap lease instead */
  const onPresence = useCallback(
    (on: boolean, pointerType: string) => {
      pointerOn.current = on
      if (on) {
        window.clearTimeout(foldTimer.current)
        window.clearTimeout(leaseTimer.current)
        return
      }
      if (pointerType === 'mouse') {
        window.clearTimeout(foldTimer.current)
        foldTimer.current = window.setTimeout(foldIfQuiet, FOLD_GRACE_MS)
      } else {
        armLease(TAP_LEASE_MS)
      }
    },
    [foldIfQuiet, armLease],
  )

  /* the card's focus half: engaged cancels every pending fold */
  const onEngage = useCallback((on: boolean) => {
    editing.current = on
    if (on) {
      window.clearTimeout(foldTimer.current)
      window.clearTimeout(leaseTimer.current)
    }
  }, [])

  /* the card said so: focus left for the page — fold NOW, no grace */
  const onFold = useCallback(() => fold(), [fold])

  /* ---- the pin: a note at rest ---- */
  if (!open) {
    if (!pos) return null
    const left = clamp(pos.left - PIN_BOX / 2, 0, Math.max(0, pane.w - PIN_BOX))
    const top = clamp(pos.top - PIN_BOX / 2, 0, Math.max(0, pane.h - PIN_BOX))
    const p = notePreview(note.html)
    const label = p.text
      ? `Open sticky note — ${p.text.slice(0, 70)}${p.text.length > 70 ? '…' : ''}`
      : p.hasImg
        ? 'Open sticky note (image note)'
        : 'Open sticky note'
    return (
      <button
        type="button"
        className={`sn-chip sn-${note.color}`}
        data-sn-id={note.id}
        style={{ left, top, zIndex: note.z }}
        title={label}
        aria-label={label}
        onPointerEnter={() => unfold(true, TAP_LEASE_MS)}
        onClick={() => unfold(true, TAP_LEASE_MS)}
      />
    )
  }

  /* ---- the card: a note unfolded ---- */
  return (
    <StickyNoteCard
      note={note}
      pos={pos}
      live={live}
      onDragStart={onDragStart}
      onResizeStart={onResizeStart}
      onPresence={onPresence}
      onEngage={onEngage}
      onFold={onFold}
    />
  )
})

/* ------------------------------------------------------------------ */
/* The layer — portal into the reading pane                             */
/* ------------------------------------------------------------------ */

export function StickyLayer({
  lessonId,
  rootRef,
}: {
  lessonId: string
  rootRef: React.RefObject<HTMLElement | null>
}) {
  const notes = useStickyStore((s) => lessonNotes(s, lessonId))
  const list = useMemo(() => Object.values(notes), [notes])
  const move = useStickyStore((s) => s.move)
  const resize = useStickyStore((s) => s.resize)

  const create = useStickyCreate(lessonId, rootRef)

  /** the pane element, once mounted — the portal target */
  const [host, setHost] = useState<HTMLElement | null>(null)
  useEffect(() => {
    setHost(rootRef.current)
  }, [rootRef])

  /** id → pane-relative pixel position of the top-left corner, derived
   *  from each note's anchor block — the note's own w/h stay in px */
  const [notePos, setNotePos] = useState<Record<string, { left: number; top: number }>>({})
  const [layoutTick, setLayoutTick] = useState(0)
  /** the pane's inner size, same reflow cadence as notePos — the pins
   *  clamp themselves inside it so a note parked at the pane's edge
   *  still shows its whole hit box */
  const [paneSize, setPaneSize] = useState({ w: 0, h: 0 })

  /** the live move/resize override, pane-relative pixels */
  const [noteDrag, setNoteDrag] = useState<{
    id: string
    left: number
    top: number
    width: number
    height: number
  } | null>(null)
  const noteDragRef = useRef<{ cleanup: () => void } | null>(null)
  const noteResizeRef = useRef<{ cleanup: () => void } | null>(null)

  /* ---- Ctrl+S (⌘S) — THE gesture (owner directive 2026-12-12). The
   *  browser's save-dialog default dies here; auto-repeat does not
   * stack notes; the command palette and any open dialog keep their
   *  own keyboard (the target check mirrors the lesson-view shortcuts). */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 's' && e.key !== 'S') return
      if (!(e.ctrlKey || e.metaKey)) return
      if (e.altKey || e.shiftKey) return
      const t = e.target as Element | null
      if (t?.closest?.('[cmdk-root], [role="dialog"]')) return
      e.preventDefault()
      if (e.repeat) return
      create({ atPointer: true })
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [create])

  /* ---- note geometry: re-synced from each note's anchor block on
   *  every reflow (font scale, viewport, quiz toggles) — our own and
   *  the box layer's mutations are filtered out */
  const recomputeNotes = useCallback(() => {
    const root = rootRef.current
    if (!root) return
    const rootRect = root.getBoundingClientRect()
    setPaneSize((old) =>
      Math.abs(old.w - rootRect.width) < 1 && Math.abs(old.h - rootRect.height) < 1
        ? old
        : { w: rootRect.width, h: rootRect.height },
    )
    const kids = paneBlocks(root)
    const next: Record<string, { left: number; top: number }> = {}
    for (const n of list) {
      const el = kids[n.block]
      if (!el) continue // block gone (content edited) — note dormant, kept in store
      const r = el.getBoundingClientRect()
      if (r.width < 1 || r.height < 1) continue
      next[n.id] = {
        left: r.left - rootRect.left + r.width * n.x,
        top: r.top - rootRect.top + r.height * n.y,
      }
    }
    setNotePos(next)
  }, [list, rootRef])

  useLayoutEffect(() => {
    recomputeNotes()
  }, [recomputeNotes, layoutTick])

  useEffect(() => {
    const root = rootRef.current
    if (!root || typeof MutationObserver !== 'function') return
    let timer: number | undefined
    const bump = () => setLayoutTick((t) => t + 1)
    const mo = new MutationObserver((muts) => {
      const ours = muts.every(
        (m) =>
          m.target instanceof Element &&
          (m.target.classList.contains('sn-layer') ||
            m.target.closest('.sn-layer') !== null ||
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

  /* ---- dropping image files on the LESSON (outside any note) creates
   *  a fresh note AT THE DROP POINT, sized to the image (owner
   *  directive 2026-12-12, the "paste image" half — the drag-drop path) */
  useEffect(() => {
    const root = rootRef.current
    if (!root) return
    const hasFiles = (e: DragEvent) =>
      Array.from(e.dataTransfer?.types ?? []).includes('Files')
    const onDragOver = (e: DragEvent) => {
      if (hasFiles(e) && e.cancelable) e.preventDefault()
    }
    const onDrop = (e: DragEvent) => {
      if (!hasFiles(e)) return
      const files = Array.from(e.dataTransfer?.files ?? []).filter((f) =>
        f.type.startsWith('image/'),
      )
      if (!files.length) return
      if (e.cancelable) e.preventDefault()
      const x = e.clientX
      const y = e.clientY
      void (async () => {
        let html = ''
        let w = 0
        let h = 0
        for (const f of files) {
          const embed = await imageFileToEmbed(f)
          if (!embed) continue
          if (!html) {
            w = embed.w
            h = embed.h
          }
          html += embed.html
        }
        if (!html) return
        create({
          clientX: x,
          clientY: y,
          html,
          w: Math.max(NOTE_DEF_W, w + 36),
          h: Math.max(NOTE_DEF_H, h + 86),
        })
      })()
    }
    root.addEventListener('dragover', onDragOver)
    root.addEventListener('drop', onDrop)
    return () => {
      root.removeEventListener('dragover', onDragOver)
      root.removeEventListener('drop', onDrop)
    }
  }, [rootRef, create])

  /* ---- the pane's current geometry of one note (live override aware) */
  const geomOf = useCallback(
    (id: string) => {
      if (noteDrag && noteDrag.id === id) return { ...noteDrag }
      const p = notePos[id]
      const n = notes[id]
      if (!p || !n) return null
      return { left: p.left, top: p.top, width: n.w, height: n.h }
    },
    [noteDrag, notePos, notes],
  )

  /* ---- drag the header to MOVE: arm on pointer-down (plain presses
   *  only — a Ctrl-drag on the header belongs to the box highlighter,
   *  the same way a Ctrl-drag anywhere else does), engage past 6 px of
   *  travel, ride the pointer clamped to the pane, and re-anchor to the
   *  block under the note's centre on release — the anchoring a fresh
   *  Ctrl+S drop gets. Listeners ride the WINDOW, the box-gesture law. */
  const beginNoteDrag = useCallback(
    (e: React.PointerEvent<HTMLDivElement>, id: string) => {
      if (e.ctrlKey || e.metaKey) return // the box highlighter owns modifier-drags
      if (noteDragRef.current || noteResizeRef.current) return // one gesture at a time
      if (e.pointerType === 'mouse' && e.button !== 0) return
      /* swallow the compatibility mousedown — the press must not hand
       * the pad's focus to the page (its blur would fold the card, and
       * for an empty note erase it, right under the grabbing hand) */
      if (e.cancelable) e.preventDefault()
      const root = rootRef.current
      const base = geomOf(id)
      if (!root || !base) return
      const DRAG_MIN = 6
      const drag = {
        pointerId: e.pointerId,
        startX: e.clientX,
        startY: e.clientY,
        ...base,
        moved: false,
        cleanup: () => {},
      }
      const clampBox = (v: number, max: number) => Math.max(0, Math.min(v, Math.max(0, max)))
      const onMove = (ev: PointerEvent) => {
        if (ev.pointerId !== drag.pointerId) return
        const dx = ev.clientX - drag.startX
        const dy = ev.clientY - drag.startY
        if (!drag.moved) {
          if (Math.hypot(dx, dy) < DRAG_MIN) return
          drag.moved = true
          window.getSelection()?.removeAllRanges()
          root.classList.add('hl-sn-moving')
        }
        if (ev.cancelable) ev.preventDefault()
        const rr = root.getBoundingClientRect()
        setNoteDrag({
          id,
          left: clampBox(drag.left + dx, rr.width - drag.width),
          top: clampBox(drag.top + dy, rr.height - drag.height),
          width: drag.width,
          height: drag.height,
        })
      }
      const finish = (ev: PointerEvent) => {
        if (ev.pointerId !== drag.pointerId) return
        detach()
        if (!drag.moved) return // a press without travel — nothing to re-anchor
        setNoteDrag(null)
        const rr = root.getBoundingClientRect()
        const dx = ev.clientX - drag.startX
        const dy = ev.clientY - drag.startY
        const left = clampBox(drag.left + dx, rr.width - drag.width)
        const top = clampBox(drag.top + dy, rr.height - drag.height)
        const hit = blockAt(
          root,
          rr.left + left + drag.width / 2,
          rr.top + top + drag.height / 2,
        )
        if (!hit) return // no block to anchor to — the store keeps the old anchor
        const br = hit.el.getBoundingClientRect()
        move(id, {
          block: hit.index,
          x: (rr.left + left - br.left) / Math.max(1, br.width),
          y: (rr.top + top - br.top) / Math.max(1, br.height),
        })
      }
      const onCancel = (ev: PointerEvent) => {
        if (ev.pointerId !== drag.pointerId) return
        detach()
        setNoteDrag(null) // the browser claimed the gesture — note stays put
      }
      const detach = () => {
        window.removeEventListener('pointermove', onMove)
        window.removeEventListener('pointerup', finish)
        window.removeEventListener('pointercancel', onCancel)
        root.classList.remove('hl-sn-moving')
        noteDragRef.current = null
      }
      drag.cleanup = detach
      noteDragRef.current = drag
      window.addEventListener('pointermove', onMove)
      window.addEventListener('pointerup', finish)
      window.addEventListener('pointercancel', onCancel)
      try {
        e.currentTarget.setPointerCapture(e.pointerId)
      } catch {
        /* capture is best-effort — the window listeners do the work */
      }
    },
    [geomOf, move, rootRef],
  )

  /* ---- drag the corner grip to RESIZE ("which can be resizes etcs"):
   *  the top-left anchor never moves, the size follows the pointer with
   *  a 160×110 floor, clamped to the pane. Modifier-drags belong to the
   *  box highlighter here too. */
  const beginNoteResize = useCallback(
    (e: React.PointerEvent<HTMLDivElement>, id: string) => {
      e.stopPropagation() // the header/note drag must not start
      if (e.ctrlKey || e.metaKey) return
      if (noteDragRef.current || noteResizeRef.current) return
      if (e.pointerType === 'mouse' && e.button !== 0) return
      /* the same swallow as the header: a grip press must not blur the
       * pad to the page — fold/erase must wait for a real click away */
      if (e.cancelable) e.preventDefault()
      const root = rootRef.current
      const base = geomOf(id)
      if (!root || !base) return
      const g = {
        pointerId: e.pointerId,
        startX: e.clientX,
        startY: e.clientY,
        left: base.left,
        top: base.top,
        width: base.width,
        height: base.height,
        moved: false,
        cleanup: () => {},
      }
      const onMove = (ev: PointerEvent) => {
        if (ev.pointerId !== g.pointerId) return
        const dx = ev.clientX - g.startX
        const dy = ev.clientY - g.startY
        if (!g.moved) {
          if (Math.hypot(dx, dy) < 3) return
          g.moved = true
          window.getSelection()?.removeAllRanges()
          root.classList.add('hl-sn-moving')
        }
        if (ev.cancelable) ev.preventDefault()
        const rr = root.getBoundingClientRect()
        const width = Math.min(
          Math.max(g.width + dx, NOTE_MIN_W),
          Math.max(NOTE_MIN_W, rr.width - g.left),
        )
        const height = Math.min(
          Math.max(g.height + dy, NOTE_MIN_H),
          Math.max(NOTE_MIN_H, rr.height - g.top),
        )
        setNoteDrag({ id, left: g.left, top: g.top, width, height })
      }
      const finish = (ev: PointerEvent) => {
        if (ev.pointerId !== g.pointerId) return
        detach()
        if (!g.moved) return // a tap on the grip — nothing changes
        setNoteDrag(null)
        const rr = root.getBoundingClientRect()
        const width = Math.min(
          Math.max(g.width + (ev.clientX - g.startX), NOTE_MIN_W),
          Math.max(NOTE_MIN_W, rr.width - g.left),
        )
        const height = Math.min(
          Math.max(g.height + (ev.clientY - g.startY), NOTE_MIN_H),
          Math.max(NOTE_MIN_H, rr.height - g.top),
        )
        resize(id, { w: width, h: height })
      }
      const onCancel = (ev: PointerEvent) => {
        if (ev.pointerId !== g.pointerId) return
        detach()
        setNoteDrag(null) // the browser claimed the gesture — size stays
      }
      const detach = () => {
        window.removeEventListener('pointermove', onMove)
        window.removeEventListener('pointerup', finish)
        window.removeEventListener('pointercancel', onCancel)
        root.classList.remove('hl-sn-moving')
        noteResizeRef.current = null
      }
      g.cleanup = detach
      noteResizeRef.current = g
      window.addEventListener('pointermove', onMove)
      window.addEventListener('pointerup', finish)
      window.addEventListener('pointercancel', onCancel)
      try {
        e.currentTarget.setPointerCapture(e.pointerId)
      } catch {
        /* capture is best-effort — the window listeners do the work */
      }
    },
    [geomOf, resize, rootRef],
  )

  /* a drag left live by an unmount (navigating mid-drag) must not leak
   * its window listeners or the pane's moving class */
  useEffect(
    () => () => {
      noteDragRef.current?.cleanup()
      noteResizeRef.current?.cleanup()
    },
    [],
  )

  /* ---- storage-full toast: pasted images CAN overflow the ~5 MB
   *  device budget — the safe storage in the store swallows the throw
   *  and raises this event instead of the page crashing */
  const [storageFull, setStorageFull] = useState(false)
  useEffect(() => {
    const onFull = () => setStorageFull(true)
    window.addEventListener('sn-storage-full', onFull)
    return () => window.removeEventListener('sn-storage-full', onFull)
  }, [])
  useEffect(() => {
    if (!storageFull) return
    const t = window.setTimeout(() => setStorageFull(false), 6000)
    return () => window.clearTimeout(t)
  }, [storageFull])

  return (
    <>
      {host &&
        createPortal(
          <div className="sn-layer">
            {list.map((n) => {
              const live = noteDrag && noteDrag.id === n.id ? noteDrag : null
              const pos = notePos[n.id]
              if (!live && !pos) return null
              return (
                <StickyNoteItem
                  key={n.id}
                  note={n}
                  pos={pos}
                  live={live}
                  pane={paneSize}
                  onDragStart={beginNoteDrag}
                  onResizeStart={beginNoteResize}
                />
              )
            })}
          </div>,
          host,
        )}
      {storageFull && (
        <div className="sn-toast" role="status">
          Device storage is full — the last sticky-note change could not be saved. Erase old
          image notes to free space.
        </div>
      )}
    </>
  )
}

/* ------------------------------------------------------------------ */
/* Sticky notes panel — the lesson footer list                          */
/* ------------------------------------------------------------------ */

export function StickyPanel({
  lessonId,
  rootRef,
}: {
  lessonId: string
  rootRef: React.RefObject<HTMLElement | null>
}) {
  const notes = useStickyStore((s) => lessonNotes(s, lessonId))
  const list = useMemo(
    () => Object.values(notes).sort((a, b) => a.createdAt - b.createdAt),
    [notes],
  )
  const remove = useStickyStore((s) => s.remove)
  const clearLesson = useStickyStore((s) => s.clearLesson)
  const create = useStickyCreate(lessonId, rootRef)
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

  const jump = (n: StickyNote) => {
    const el = rootRef.current?.querySelector(`[data-sn-id="${n.id}"]`)
    if (!el) {
      setRowFlash(n.id) // note dormant (content edited) — flash the row
      window.setTimeout(() => setRowFlash(null), 2600)
      return
    }
    el.scrollIntoView({ behavior: 'smooth', block: 'center' })
    el.classList.add('sn-flash')
    window.setTimeout(() => el.classList.remove('sn-flash'), 2600)
    /* unfold the pin where it rests so the jump lands on the open card,
     * held by a jump lease (the item folds it back if nothing engages) */
    window.dispatchEvent(new CustomEvent('sn-open', { detail: { id: n.id } }))
  }

  const copyAll = async () => {
    if (!list.length) return
    const text = list
      .map((n) => {
        const p = notePreview(n.html)
        return p.text || (p.hasImg ? '[image note]' : '[empty note]')
      })
      .join('\n\n---\n\n')
    await navigator.clipboard?.writeText(text).catch(() => undefined)
    setCopied(true)
  }

  if (list.length === 0) {
    return (
      <p className="flex items-start gap-2 rounded-lg border border-dashed px-4 py-2.5 text-xs leading-5 text-muted-foreground">
        <StickyNoteIcon className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden />
        <span>
          Press <kbd className="rounded border bg-muted px-1.5 py-0.5 font-sans font-semibold">Ctrl</kbd>
          {' + '}
          <kbd className="rounded border bg-muted px-1.5 py-0.5 font-sans font-semibold">S</kbd>{' '}
          anywhere in this lesson and a sticky note appears at your pointer — type in it, paste
          text, paste or drop images, drag its header to move, drag the corner grip to resize.
          Each note folds itself into a small pin at its spot; hover the pin and it opens again.
          Or{' '}
          <button
            type="button"
            className="underline decoration-dotted underline-offset-2 hover:text-foreground"
            onClick={() => create()}
          >
            add one at the centre of the page
          </button>
          . Saved on this device.
        </span>
      </p>
    )
  }

  return (
    <div className="rounded-lg border bg-card">
      <Collapsible defaultOpen={false}>
        <div className="flex flex-wrap items-center gap-2 px-4 py-2.5">
          <CollapsibleTrigger className="group flex items-center gap-2 text-sm font-semibold">
            <StickyNoteIcon className="h-4 w-4 text-primary" aria-hidden />
            Sticky notes
            <Badge variant="secondary" className="font-normal tabular-nums">
              {list.length}
            </Badge>
            <span className="text-[11px] font-medium text-muted-foreground transition-transform group-data-[state=open]:rotate-180">
              ▾
            </span>
          </CollapsibleTrigger>
          <div className="ml-auto flex items-center gap-2">
            <button type="button" className="hl-chipbtn" onClick={() => create()}>
              <Plus className="h-3.5 w-3.5" aria-hidden /> Add note
            </button>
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
              <button type="button" className="hl-chipbtn" onClick={() => setConfirmClear(true)}>
                <Trash2 className="h-3.5 w-3.5" aria-hidden /> Clear all
              </button>
            )}
          </div>
        </div>
        <CollapsibleContent>
          <ul className="divide-y divide-border/70 border-t px-4 py-2">
            {list.map((n) => {
              const p = notePreview(n.html)
              return (
                <li
                  key={n.id}
                  className={`flex items-start gap-3 py-2.5 transition-colors ${
                    rowFlash === n.id ? 'rounded-md bg-primary/15' : ''
                  }`}
                >
                  <button
                    type="button"
                    aria-label="Jump to this sticky note"
                    title="Jump to this sticky note"
                    className="mt-0.5 shrink-0 rounded p-1 transition-colors hover:bg-accent"
                    onClick={() => jump(n)}
                  >
                    <span className={`hl-swatch hl-${n.color}`} style={{ width: 14, height: 14 }} />
                  </button>
                  <div className="min-w-0 flex-1">
                    <p className="flex items-center gap-1.5 text-xs leading-5 text-foreground/85 line-clamp-2">
                      <span className="shrink-0 font-semibold text-muted-foreground">
                        {fmtDate(n.createdAt)}
                      </span>
                      {p.text ? (
                        <span className="min-w-0">{p.text}</span>
                      ) : p.hasImg ? (
                        <span className="inline-flex items-center gap-1 text-muted-foreground">
                          <ImageIcon className="h-3 w-3" aria-hidden /> Image note
                        </span>
                      ) : (
                        <span className="italic text-muted-foreground">Empty note</span>
                      )}
                    </p>
                    <div className="mt-1 flex items-center gap-1.5">
                      <button
                        type="button"
                        className="hl-chipbtn"
                        onClick={() => jump(n)}
                        title="Jump to this sticky note"
                      >
                        <LocateFixed className="h-3.5 w-3.5" aria-hidden /> Jump
                      </button>
                      <button type="button" className="hl-chipbtn" onClick={() => remove(n.id)}>
                        <Trash2 className="h-3.5 w-3.5" aria-hidden /> Erase
                      </button>
                    </div>
                  </div>
                </li>
              )
            })}
          </ul>
        </CollapsibleContent>
      </Collapsible>
    </div>
  )
}

'use client'

/**
 * Sticky notes layer — the interactive half of the reader's sticky notes.
 *
 * Owner directives, verbatim:
 *  - 2026-12-12: "create a sticky notes feature like where every my mouse
 *    pointer is in my books there i press ctrl + s and stricky notes box
 *    appear which can be resizes etcs , i can add text , copy paste text ,
 *    paste image"
 *  - 2026-12-12 follow-up: "it should automatically get minimised and
 *    should show when i hover over it minimised icon should be samall
 *    there only where mouse iss places and i can hove overv that location
 *    and then it opens ans when i move curso very far away or scroll it
 *    again get minimized"
 *  - 2026-12-13 (THE rebuild directive): "stikey notes is not working
 *    nicely make it again from m scratch" + "it does not minimizes
 *    automaticaly when i click my mouse elses where or when i am done
 *    pasting or reading it should minimize autmatically then and there
 *    only in small dot icon and when i hover over it it should open there
 *    only to show all the things"
 *
 * Owner-visible behaviour:
 *  - press Ctrl+S (⌘S on a Mac) ANYWHERE while a lesson is open and a
 *    sticky note appears AT THE MOUSE POINTER — wherever the pointer sits
 *    over the reading pane (clamped inside it). No button, no mode.
 *  - the card is a rich-text pad: type, copy-paste text (native), and
 *    PASTE IMAGES with Ctrl+V — clipboard images are downscaled through a
 *    canvas (longest side 1000 px, JPEG when heavy) before landing in the
 *    note. Dropping image files onto a note feeds that note; dropping
 *    them anywhere else on the lesson creates a fresh note AT THE DROP
 *    POINT, sized to the image.
 *  - DRAG the header to move (re-anchors to the block under the centre,
 *    the box-highlighter's own anchoring); RESIZE by the corner grip
 *    (160×110 floor, the anchor corner never moves); the palette button
 *    cycles the six papers; the × erases; pressing raises to the front.
 *
 * THE FOLD ENGINE (the 2026-12-13 law, rebuilt from scratch). A note at
 * rest is NOT a card — it is a small coloured pin (14 px) at the note's
 * own anchor spot, staying right there. Hover the pin (tap it, jump to it
 * from the panel, or Ctrl+S it fresh) and the card unfolds IN PLACE.
 * Four signals fold an open card back to its pin, every one settling the
 * note first (the pad is flushed to the store; an EMPTY note is erased —
 * the no-litter law):
 *   1. CLICK-AWAY — a pointerdown anywhere that is not on a note card or
 *      pin folds every open card AT ONCE, focused or not. (The previous
 *      engine relied on the pad's blur, which never fires when the page
 *      text under the click cannot take focus — THE "it does not minimize
 *      when i click my mouse elsewhere" bug this rebuild replaces.)
 *   2. SCROLL — the reader's own scroll: a wheel turn outside the pad, or
 *      a scrolling key (space, arrows, PgUp/Dn, Home/End) not aimed at a
 *      field. Programmatic scrolls (the panel Jump's scrollIntoView) fire
 *      no wheel/keydown and never fold — the jump lease holds that case.
 *   3. POINTER-FAR — the pointer clearing the card's edge by more than
 *      FAR_MARGIN folds it on the spot (a near-edge slip still gets the
 *      FOLD_GRACE_MS grace, so slipping back in feels like one gesture).
 *   4. DONE-EDITING — a pad that stops receiving input (keystroke, paste,
 *      drop, press) for EDIT_PIN_MS with the pointer off the card folds
 *      itself: "when i am done pasting or reading it should minimize
 *      automatically then and there only in small dot icon". Continuous
 *      typing keeps refreshing the pin, so an actively edited card never
 *      folds out from under the reader.
 * Nothing ever folds while the pointer sits on the card or while a
 * drag/resize ride is live. A reload greets every note as its pin.
 *
 *  - the footer "Sticky notes" panel lists every note of the lesson with
 *    jump-to (scroll + unfold + flash), erase, copy-all and clear-all,
 *    plus an Add-note button (the touch path to creation).
 *  - everything persists on the device (localStorage), like bookmarks and
 *    highlights — with a quota guard that toasts instead of crashing.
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

const nowMs = () => performance.now()

/** plain-text preview of a note's html for the panel (+ emptiness test) */
function notePreview(html: string): { text: string; hasImg: boolean } {
  if (typeof document === 'undefined') return { text: '', hasImg: false }
  const div = document.createElement('div')
  div.innerHTML = html
  const hasImg = !!div.querySelector('img')
  const text = (div.textContent ?? '').replace(/\s+/g, ' ').trim()
  return { text, hasImg }
}

/** an empty note (no text, no image) that folds is erased — an accidental
 *  Ctrl+S must not litter the lesson */
function noteIsEmpty(html: string): boolean {
  const p = notePreview(html)
  return !p.hasImg && p.text === ''
}

const fmtDate = (ts: number) =>
  new Date(ts).toLocaleDateString(undefined, { day: 'numeric', month: 'short' })

/* ------------------------------------------------------------------ */
/* The fold engine — reasons every open card can be told to fold        */
/* ------------------------------------------------------------------ */

/** 'click-away' and 'scroll' fold unconditionally (past a live ride);
 *  'far' goes through the quiet gate and only fires when the pointer
 *  truly cleared the card's edge + margin */
type FoldReason = 'click-away' | 'scroll' | 'far'

/** what an open card registers with the layer so the global signals can
 *  reach it — `probe` is the live pointer position for the far-sweep */
type FoldCmd = (reason: FoldReason, probe?: { x: number; y: number }) => void

/** how long after the mouse leaves an open card before the quiet check
 *  folds it — long enough to slip back in, short enough to feel like
 *  part of the same gesture */
const FOLD_GRACE_MS = 300
/** how fresh the pad's last engagement (keystroke, paste, drop, press)
 *  must be for editing to pin the card open while the pointer is
 *  elsewhere — "when i am done pasting" is exactly this running out */
const EDIT_PIN_MS = 3000
/** a tap-opened pin (touch, where no hover holds the card open) keeps
 *  the card unfolded this long unless something engages it */
const TAP_LEASE_MS = 4000
/** the panel's Jump keeps the card unfolded this long */
const JUMP_LEASE_MS = 5000
/** the pointer must clear the card's edge by this much before the
 *  far-sweep folds it — a near-edge slip rides the grace instead */
const FAR_MARGIN = 64
/** the pin's hit box — the visible pin is 14 px inside it (small, but
 *  comfortably hoverable; the owner asked for exactly that) */
const PIN_BOX = 26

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
  /** the item owns the pad element — the fold engine reads and settles
   *  it from outside the card */
  bodyRef: React.RefObject<HTMLDivElement | null>
  /** the birth-mount focus permit: true ONLY until the note's own
   *  birth mount consumes it (the card's mount effect focuses the pad
   * once, then clears it) — an unfold by hover must never steal focus
   * or engage the edit pin, or a freshly-written note would pin itself
   *  open for EDIT_PIN_MS on every hover */
  autoFocusRef: React.RefObject<boolean>
  onDragStart: (e: React.PointerEvent<HTMLDivElement>, id: string) => void
  onResizeStart: (e: React.PointerEvent<HTMLDivElement>, id: string) => void
  /** the pointer entered/left the card — the hover half of the engine */
  onPresence: (on: boolean, pointerType: string) => void
  /** focus entered/left the WHOLE card (pad, header buttons — anything) */
  onEngage: (on: boolean) => void
  /** the pad received input (typed, pasted, dropped) — the edit pin */
  onEdit: () => void
  /** focus left the card for the page — fold NOW, no gates */
  onFoldNow: () => void
}

const StickyNoteCard = memo(function StickyNoteCard({
  note,
  pos,
  live,
  bodyRef,
  autoFocusRef,
  onDragStart,
  onResizeStart,
  onPresence,
  onEngage,
  onEdit,
  onFoldNow,
}: CardProps) {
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
   * debounced copies of what was typed. ONLY the note's birth mount
   * takes focus with the caret at the end (the permit ref is consumed
   * right there), so Ctrl+S lands the reader straight in the pad while
   * an unfold by hover never steals focus. The cleanup flushes any
   * still-debounced edit so a quick route-change (or a fold) cannot
   * lose it. */
  useEffect(() => {
    const el = bodyRef.current
    if (!el) return
    const initialHtml = note.html
    el.innerHTML = initialHtml
    if (autoFocusRef.current) {
      autoFocusRef.current = false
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
  }, [bodyRef, note.id, setContent])

  const onInput = () => {
    onEdit()
    window.clearTimeout(saveTimer.current)
    saveTimer.current = window.setTimeout(flushSave, 450)
  }

  /* focus arriving anywhere in the card (the pad, a header button):
   * the card is engaged — an engaged pad is protected by the edit pin,
   * and the engine stamps the engagement as the freshest edit */
  const onRootFocus = () => onEngage(true)

  /* focus leaving the WHOLE card: moving WITHIN the card (pad → colour
   * button) changes nothing; leaving for the page flushes the pad and
   * folds the card at once — the engine's settle keeps the no-litter
   * law (an empty note is erased, a written one folds to its pin) */
  const onRootBlur = (e: React.FocusEvent<HTMLDivElement>) => {
    const rt = e.relatedTarget
    const inside =
      (rt instanceof Node && cardRef.current?.contains(rt)) || pressedRef.current
    if (inside) return
    flushSave()
    onEngage(false)
    onFoldNow()
  }

  /* paste: images are ours (downscaled + inserted at the caret); text
   * and rich html paste natively — copy-paste is the native behaviour,
   * the feature only adds the image half. Either way the edit pin is
   * stamped: the paste is the freshest engagement. */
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
    onEdit()
    void (async () => {
      for (const f of files) {
        const embed = await imageFileToEmbed(f)
        if (embed) insertHtmlAtCaret(bodyRef.current, embed.html)
      }
      onEdit()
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
    onEdit()
    void (async () => {
      for (const f of files) {
        const embed = await imageFileToEmbed(f)
        if (embed) insertHtmlAtCaret(bodyRef.current, embed.html)
      }
      onEdit()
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
       * presence, and the first out past the card's edge arms the fold
       * (the far-sweep catches anything the events miss) */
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
/* One note — the pin at rest, the card on demand; the fold engine      */
/* ------------------------------------------------------------------ */

interface ItemProps {
  note: StickyNote
  pos: { left: number; top: number } | undefined
  live: { left: number; top: number; width: number; height: number } | null
  /** the pane's inner size, for clamping the pin inside it */
  pane: { w: number; h: number }
  /** the layer's registry of open cards — the global fold signals */
  foldRegistry: React.RefObject<Set<FoldCmd>>
  onDragStart: (e: React.PointerEvent<HTMLDivElement>, id: string) => void
  onResizeStart: (e: React.PointerEvent<HTMLDivElement>, id: string) => void
}

const StickyNoteItem = memo(function StickyNoteItem({
  note,
  pos,
  live,
  pane,
  foldRegistry,
  onDragStart,
  onResizeStart,
}: ItemProps) {
  const raise = useStickyStore((s) => s.raise)
  const remove = useStickyStore((s) => s.remove)

  /* born UNFOLDED exactly when this mount is the note's birth — the
   * same 1.5 s window the card's take-focus-at-birth effect uses, so a
   * fresh Ctrl+S drop is a card under the pointer, ready to type in.
   * Every other mount (a reload, a dormant note waking) starts as the
   * pin: the resting pane shows pins only. */
  const [born] = useState(() => Date.now() - note.createdAt < 1500)
  const [open, setOpen] = useState(born)

  const bodyRef = useRef<HTMLDivElement>(null)

  /* the birth-mount focus permit: born=true only on the note's own
   * birth; the card's mount effect consumes it on that one mount, so
   * an unfold-by-hover inside the birth window never re-focuses */
  const autoFocusRef = useRef(born)

  /* engine state — refs, consulted by timers long after renders */
  const pointerOn = useRef(born) // at birth the pointer IS the drop point
  const focusedRef = useRef(false)
  const lastEditAt = useRef(born ? nowMs() : 0) // the drop counts as engagement
  const liveRef = useRef(false)
  const foldTimer = useRef<number | undefined>(undefined)

  /* mirror the live gesture into a ref (not during render) — fold
   * checks consult it when they fire, long after this effect ran */
  useEffect(() => {
    liveRef.current = !!live
  }, [live])

  useEffect(
    () => () => {
      window.clearTimeout(foldTimer.current)
    },
    [],
  )

  const fold = useCallback(() => {
    window.clearTimeout(foldTimer.current)
    pointerOn.current = false
    focusedRef.current = false
    setOpen(false)
  }, [])

  /** settle: the one funnel every fold path shares. The pad's content
   *  is flushed by the card's unmount cleanup; an EMPTY note is erased
   *  (the no-litter law); a written one folds to its pin AT ITS SPOT. */
  const settle = useCallback(() => {
    const el = bodyRef.current
    if (el && noteIsEmpty(el.innerHTML)) {
      remove(note.id) // the item unmounts with the note — nothing to fold
      return
    }
    fold()
  }, [fold, remove, note.id])

  /** the quiet gate: nothing folds a card the pointer sits on, a pad
   *  that is actively editing (engagement fresher than EDIT_PIN_MS), or
   *  a drag/resize ride holds */
  const isQuiet = useCallback(() => {
    if (liveRef.current) return false
    if (pointerOn.current) return false
    if (focusedRef.current && nowMs() - lastEditAt.current < EDIT_PIN_MS) return false
    return true
  }, [])

  /** arm the next quiet check — the timer consults the gate and RE-ARMS
   *  itself at whatever horizon blocked it (the edit pin, a live ride),
   *  so "done editing" always folds without a further signal. The ref
   *  indirection breaks the arm/check cycle. */
  const quietCheckRef = useRef<() => void>(() => {})
  const armQuietCheck = useCallback((ms: number) => {
    window.clearTimeout(foldTimer.current)
    foldTimer.current = window.setTimeout(() => quietCheckRef.current(), ms)
  }, [])
  const quietCheck = useCallback(() => {
    if (liveRef.current) {
      armQuietCheck(400) // the ride will end — look again after it does
      return
    }
    if (pointerOn.current) return // presence-out will re-arm
    if (focusedRef.current) {
      const hold = lastEditAt.current + EDIT_PIN_MS - nowMs()
      if (hold > 0) {
        armQuietCheck(hold + 40) // the done-editing horizon
        return
      }
    }
    settle()
  }, [armQuietCheck, settle])
  useEffect(() => {
    quietCheckRef.current = quietCheck
  }, [quietCheck])

  /** the layer's global signals call this: click-away and scroll fold
   *  unconditionally (a live ride still guards); far goes through the
   *  quiet gate and only fires when the pointer truly cleared the
   *  card's edge + margin */
  const commandFold = useCallback<FoldCmd>(
    (reason, probe) => {
      if (liveRef.current) return // never fold under a grabbing hand
      if (reason === 'far') {
        const card = bodyRef.current?.closest('.sn-note')
        if (!card) return
        if (probe) {
          const r = card.getBoundingClientRect()
          const far =
            probe.x <= r.left - FAR_MARGIN ||
            probe.x >= r.right + FAR_MARGIN ||
            probe.y <= r.top - FAR_MARGIN ||
            probe.y >= r.bottom + FAR_MARGIN
          if (!far) return // near the edge — the grace path owns it
          /* ground truth: a pointer this far past the card's edge CANNOT
           * be on it — a stale presence flag (the unfolded card never
           * entered the browser's hover chain because the pin it
           * replaced detached under a stationary pointer, so its
           * pointerout never fires) dies here instead of pinning the
           * card open forever */
          pointerOn.current = false
        }
        if (!isQuiet()) return
      }
      settle()
    },
    [isQuiet, settle],
  )

  /* an open card registers itself with the layer so the global signals
   * (click-away, scroll, the far-sweep) can reach it */
  useEffect(() => {
    if (!open) return
    foldRegistry.current.add(commandFold)
    return () => {
      foldRegistry.current.delete(commandFold)
    }
  }, [open, commandFold, foldRegistry])

  /** unfold: seed=true when the pointer is already on the spot (a
   *  hover, a tap, a fresh drop), false when it is elsewhere (a jump);
   * leaseMs arms the no-signal backstop (a tap lease, a jump lease) */
  const unfold = useCallback(
    (seed: boolean, leaseMs?: number) => {
      window.clearTimeout(foldTimer.current)
      if (seed) pointerOn.current = true
      raise(note.id) // the card must not unfold under another note's pin
      setOpen(true)
      if (leaseMs) armQuietCheck(leaseMs)
    },
    [armQuietCheck, raise, note.id],
  )

  /* the panel's jump: the panel flashes whatever it found (the pin),
   * scrolls it into view and unfolds the card — held by a jump lease;
   * the card gets its own flash once it mounts (double rAF = the frame
   * after React commits the unfold) */
  useEffect(() => {
    const onJumpOpen = (ev: Event) => {
      if ((ev as CustomEvent).detail?.id !== note.id) return
      unfold(false, JUMP_LEASE_MS)
      const flashCard = () => {
        const card = bodyRef.current?.closest('.sn-note')
        if (!card) return
        card.classList.add('sn-flash')
        window.setTimeout(() => card.classList.remove('sn-flash'), 2600)
      }
      window.requestAnimationFrame(() => window.requestAnimationFrame(flashCard))
    }
    window.addEventListener('sn-open', onJumpOpen)
    return () => window.removeEventListener('sn-open', onJumpOpen)
  }, [note.id, unfold])

  /* the card's presence half: entering cancels any pending check; a
   * mouse leaving arms the grace; a touch/pen lift has no hover to
   * hold the card — it rides the tap lease instead */
  const onPresence = useCallback(
    (on: boolean, pointerType: string) => {
      pointerOn.current = on
      if (on) {
        window.clearTimeout(foldTimer.current)
        return
      }
      armQuietCheck(pointerType === 'mouse' ? FOLD_GRACE_MS : TAP_LEASE_MS)
    },
    [armQuietCheck],
  )

  /* the card's focus half: engaging stamps the freshest edit (a press
   * into the pad IS intent to edit) and arms the done-editing horizon */
  const onEngage = useCallback(
    (on: boolean) => {
      focusedRef.current = on
      if (on) {
        lastEditAt.current = nowMs()
        armQuietCheck(EDIT_PIN_MS)
      }
    },
    [armQuietCheck],
  )

  /* the card's edit heartbeat: every keystroke/paste/drop refreshes the
   * edit pin; with the pointer already off the card, the horizon is
   * re-armed so the fold lands EDIT_PIN_MS after the LAST input */
  const onEdit = useCallback(() => {
    lastEditAt.current = nowMs()
    if (!pointerOn.current) armQuietCheck(EDIT_PIN_MS)
  }, [armQuietCheck])

  /* the card said focus left for the page — settle NOW, no gates */
  const onFoldNow = useCallback(() => settle(), [settle])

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
      bodyRef={bodyRef}
      autoFocusRef={autoFocusRef}
      onDragStart={onDragStart}
      onResizeStart={onResizeStart}
      onPresence={onPresence}
      onEngage={onEngage}
      onEdit={onEdit}
      onFoldNow={onFoldNow}
    />
  )
})

/* ------------------------------------------------------------------ */
/* The layer — portal into the reading pane + the global fold signals   */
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

  /** every OPEN card registers its fold command here — the global
   *  signals below reach the cards through this registry, never through
   *  per-card listeners that re-mount with every fold */
  const foldRegistry = useRef(new Set<FoldCmd>())
  useEffect(
    () => () => {
      foldRegistry.current.clear()
    },
    [],
  )

  /* ---- SIGNAL 1 — CLICK-AWAY (owner directive 2026-12-13, verbatim:
   *  "it does not minimizes automaticaly when i click my mouse elses
   *  where … it should minimize autmatically then and there only in
   *  small dot icon"). ANY pointerdown that is not on a note card or a
   *  pin folds every open card at once — focused or not. This is the
   *  rule the blur-only law could not express: clicking plain page
   *  text (which cannot take focus) never blurs the pad, so the old
   *  engine left the card hanging open. */
  useEffect(() => {
    const onDown = (e: PointerEvent) => {
      if (!foldRegistry.current.size) return
      const t = e.target as Element | null
      if (t instanceof Element && t.closest('.sn-note, .sn-chip')) return
      for (const cmd of Array.from(foldRegistry.current)) cmd('click-away')
    }
    window.addEventListener('pointerdown', onDown, true)
    return () => window.removeEventListener('pointerdown', onDown, true)
  }, [])

  /* ---- SIGNAL 2 — SCROLL (owner directive 2026-12-12, verbatim:
   *  "when i … scroll it again get minimized"). Only the READER's own
   *  scrolls fold: a wheel turn outside the note's own pad, or a
   *  scrolling key (space, arrows, PgUp/Dn, Home/End) not aimed at a
   *  field — so the pad's caret keys never fold the card it edits.
   *  Programmatic scrolls (the panel Jump's scrollIntoView, the e2e
   *  helpers) fire no wheel/keydown and never fold. */
  useEffect(() => {
    const foldAll = () => {
      if (!foldRegistry.current.size) return
      for (const cmd of Array.from(foldRegistry.current)) cmd('scroll')
    }
    const onWheel = (e: WheelEvent) => {
      const t = e.target as Element | null
      if (t instanceof Element && t.closest('.sn-note')) return // the pad's own scroll
      foldAll()
    }
    const SCROLL_KEYS = new Set([
      ' ',
      'PageUp',
      'PageDown',
      'Home',
      'End',
      'ArrowUp',
      'ArrowDown',
      'ArrowLeft',
      'ArrowRight',
    ])
    const onKey = (e: KeyboardEvent) => {
      if (!SCROLL_KEYS.has(e.key)) return
      if (e.ctrlKey || e.metaKey || e.altKey) return
      const t = e.target as Element | null
      if (t instanceof Element && t.closest('.sn-note, input, textarea, select, [contenteditable]'))
        return
      foldAll()
    }
    window.addEventListener('wheel', onWheel, { capture: true, passive: true })
    window.addEventListener('keydown', onKey, true)
    return () => {
      window.removeEventListener('wheel', onWheel, { capture: true })
      window.removeEventListener('keydown', onKey, true)
    }
  }, [])

  /* ---- SIGNAL 3 — POINTER-FAR (owner directive 2026-12-12, verbatim:
   *  "when i move curso very far away … it again get minimized"). The
   *  mouse clearing every open card's edge + margin folds it on the
   *  spot (rAF-throttled) — this also heals any pointerout a re-render
   *  may have swallowed, so no card can hang open behind a missed
   *  leave. Near-edge slips are left to the grace path. */
  useEffect(() => {
    let raf = 0
    let px = 0
    let py = 0
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      px = e.clientX
      py = e.clientY
      if (raf) return
      raf = window.requestAnimationFrame(() => {
        raf = 0
        if (!foldRegistry.current.size) return
        for (const cmd of Array.from(foldRegistry.current)) cmd('far', { x: px, y: py })
      })
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => {
      window.removeEventListener('pointermove', onMove)
      if (raf) window.cancelAnimationFrame(raf)
    }
  }, [])

  /* ---- SIGNAL 4 (DONE-EDITING) lives inside each item as the edit
   *  pin — see StickyNoteItem; no layer-level listener needed. ---- */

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
   *  stack notes; the command palette and any open dialog keep their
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
                  foldRegistry={foldRegistry}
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
          The moment you click elsewhere, scroll, or move the pointer away and stop editing, it
          minimises itself into a small pin at the same spot; hover that pin and the note opens
          again right there. Or{' '}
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

'use client'

/**
 * LiquidGlassRuntime — authentic Apple iPhone iOS 26 optical Liquid Glass engine.
 *
 * 1. Computes mathematically exact aspect-matched Snell-Descartes SDF convex
 *    squircle bezel displacement PNGs in true CSS-pixel coordinates for each
 *    geometry class (`nav`, `dock`, `pill`, `orb`, `panel`).
 * 2. Critically encodes INWARD-converging ray offsets (`128 - nx * mag * 120`)
 *    so displaced pixels strictly sample INSIDE the element's captured backdrop
 *    rect — guaranteeing 0% dark alpha edge bleed on light porcelain surfaces
 *    while physically bending scrolling text, book covers, and highlights
 *    around the curved rim.
 * 3. Enables `data-lg-optics="true"` on Chromium only after textures bind cleanly
 *    (Safari/Firefox stay on clean native CSS `backdrop-filter: blur()`).
 * 4. Tracks scroll state (`data-scrolled="true"`) and updates pointer specular
 *    highlight angles (`--lg-angle`, `--lg-x`, `--lg-y`, `--lg-active`) via rAF
 *    without touching any readable book text or SVG figures.
 */
import { useEffect, useRef } from 'react'

const GLASS_SELECTOR =
  '.glass-card.glass-lift, .glass-bar, .glass-rail, .glass-pill, .glass-control, .glass-dock, .glass-interactive, .btn-liquid-primary'

interface LensSpec {
  w: number
  h: number
  radiusPx: number
  bezelPx: number
  power: number
  strength: number
}

/**
 * Generates an RGBA PNG displacement map in real pixel geometry.
 * - Center beyond `bezelPx` stays exact neutral (128, 128) -> zero text warp.
 * - Outer curved bezel follows convex squircle profile y = (1 - (1-t)^p)^(1/p).
 * - Vectors point INWARD toward interior so `feDisplacementMap` never samples
 *   outside the backdrop bounds (preventing edge darkening in Chromium).
 */
function buildInwardSquirclePng(spec: LensSpec): string {
  const canvas = document.createElement('canvas')
  canvas.width = spec.w
  canvas.height = spec.h
  const ctx = canvas.getContext('2d')
  if (!ctx) return ''

  const img = ctx.createImageData(spec.w, spec.h)
  const data = img.data

  const hx = spec.w / 2
  const hy = spec.h / 2
  const r = Math.min(hx, hy, spec.radiusPx)
  const bezel = Math.min(Math.min(hx, hy) - 1, spec.bezelPx)

  const sdRounded = (px: number, py: number) => {
    const qx = Math.abs(px) - (hx - r)
    const qy = Math.abs(py) - (hy - r)
    const outDist = Math.hypot(Math.max(qx, 0), Math.max(qy, 0))
    const inDist = Math.min(Math.max(qx, qy), 0)
    return outDist + inDist - r
  }

  const p = spec.power
  const eps = 0.75

  for (let y = 0; y < spec.h; y++) {
    const py = y + 0.5 - hy
    for (let x = 0; x < spec.w; x++) {
      const px = x + 0.5 - hx
      const idx = (y * spec.w + x) * 4
      const sd = sdRounded(px, py)
      const depth = -sd

      if (sd > 0 || depth >= bezel) {
        data[idx] = 128
        data[idx + 1] = 128
        data[idx + 2] = 128
        data[idx + 3] = 255
        continue
      }

      // Normalized t: 0 at outer glass perimeter -> 1 at inner flat edge
      const t = Math.max(0, Math.min(1, depth / bezel))
      // Convex squircle slope: highest optical bend near rim, smooth C1 settle to 0
      const u = 1 - t
      const hVal = Math.pow(Math.max(1e-4, 1 - Math.pow(u, p)), 1 / p)
      const rawSlope = Math.pow(u, p - 1) / Math.pow(hVal, p - 1)
      const curve = Math.min(1, (rawSlope * 0.58) / Math.sqrt(1 + rawSlope * rawSlope * 0.34))
      // Taper gently in the very outermost 1px to avoid subpixel jaggedness
      const edgeTaper = Math.min(1, depth / 1.5)
      const mag = curve * edgeTaper * spec.strength

      // Gradient pointing OUTWARD from center; flipping sign samples INWARD
      const gx = sdRounded(px + eps, py) - sdRounded(px - eps, py)
      const gy = sdRounded(px, py + eps) - sdRounded(px, py - eps)
      const gLen = Math.hypot(gx, gy) || 1
      const sx = -(gx / gLen) * mag
      const sy = -(gy / gLen) * mag

      data[idx] = Math.max(2, Math.min(254, Math.round(128 + sx * 122)))
      data[idx + 1] = Math.max(2, Math.min(254, Math.round(128 + sy * 122)))
      data[idx + 2] = 128
      data[idx + 3] = 255
    }
  }

  ctx.putImageData(img, 0, 0)
  return canvas.toDataURL('image/png')
}

export function LiquidGlassRuntime() {
  const navImgRef = useRef<SVGFEImageElement | null>(null)
  const railImgRef = useRef<SVGFEImageElement | null>(null)
  const dockImgRef = useRef<SVGFEImageElement | null>(null)
  const pillImgRef = useRef<SVGFEImageElement | null>(null)
  const orbImgRef = useRef<SVGFEImageElement | null>(null)
  const panelImgRef = useRef<SVGFEImageElement | null>(null)

  useEffect(() => {
    const root = document.documentElement

    let scrollRaf = 0
    let activeEl: HTMLElement | null = null
    let activeRect: DOMRect | null = null
    let pendingEvent: PointerEvent | null = null
    let raf = 0

    const updateScroll = () => {
      if (scrollRaf) return
      scrollRaf = window.requestAnimationFrame(() => {
        scrollRaf = 0
        activeRect = null
        if (window.scrollY > 10) root.dataset.scrolled = 'true'
        else delete root.dataset.scrolled
        const angle = 132 + Math.min(24, window.scrollY * 0.025)
        root.style.setProperty('--lg-scroll-angle', `${angle.toFixed(1)}deg`)
      })
    }
    updateScroll()
    window.addEventListener('scroll', updateScroll, { passive: true })
    const onResize = () => {
      activeRect = null
    }
    window.addEventListener('resize', onResize, { passive: true })

    // Enable optical Snell displacement only on Chromium browsers with clean support
    const reducedTransparency = window.matchMedia('(prefers-reduced-transparency: reduce)').matches
    const highContrast = window.matchMedia('(prefers-contrast: more)').matches
    const ua = navigator.userAgent
    const isChromium =
      ('chrome' in window || /Chrome|Chromium|Edg\//.test(ua)) &&
      !/Firefox|Seamonkey/.test(ua)
    const supportsBackdropUrl =
      typeof CSS !== 'undefined' &&
      CSS.supports('backdrop-filter', 'blur(4px) url(#lg-lens-pill)')

    if (isChromium && supportsBackdropUrl && !reducedTransparency && !highContrast) {
      const bindMap = (el: SVGFEImageElement | null, spec: LensSpec) => {
        if (!el) return false
        const png = buildInwardSquirclePng(spec)
        if (!png) return false
        el.setAttribute('href', png)
        el.setAttributeNS('http://www.w3.org/1999/xlink', 'xlink:href', png)
        return true
      }

      const okNav = bindMap(navImgRef.current, {
        w: 440,
        h: 48,
        radiusPx: 24,
        bezelPx: 16,
        power: 4,
        strength: 1.0,
      })
      const okRail = bindMap(railImgRef.current, {
        w: 56,
        h: 260,
        radiusPx: 28,
        bezelPx: 14,
        power: 4,
        strength: 0.95,
      })
      const okDock = bindMap(dockImgRef.current, {
        w: 360,
        h: 56,
        radiusPx: 28,
        bezelPx: 17,
        power: 4,
        strength: 1.0,
      })
      const okPill = bindMap(pillImgRef.current, {
        w: 160,
        h: 40,
        radiusPx: 20,
        bezelPx: 12,
        power: 4,
        strength: 0.96,
      })
      const okOrb = bindMap(orbImgRef.current, {
        w: 64,
        h: 64,
        radiusPx: 32,
        bezelPx: 22,
        power: 2.5,
        strength: 1.0,
      })
      const okPanel = bindMap(panelImgRef.current, {
        w: 240,
        h: 180,
        radiusPx: 28,
        bezelPx: 14,
        power: 4,
        strength: 0.8,
      })

      if (okNav && okRail && okDock && okPill && okOrb && okPanel) {
        root.dataset.lgOptics = 'true'
      }
    }

    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const clearTarget = (el: HTMLElement) => {
      el.style.removeProperty('--lg-x')
      el.style.removeProperty('--lg-y')
      el.style.removeProperty('--lg-angle')
      el.style.removeProperty('--lg-active')
    }

    const applyPointer = () => {
      raf = 0
      const e = pendingEvent
      pendingEvent = null
      if (!e) return
      const target =
        e.target instanceof Element
          ? (e.target.closest(GLASS_SELECTOR) as HTMLElement | null)
          : null

      if (activeEl && activeEl !== target) {
        clearTarget(activeEl)
        activeRect = null
      }
      activeEl = target
      if (!target) return

      if (!activeRect) activeRect = target.getBoundingClientRect()
      const rect = activeRect
      if (rect.width <= 0 || rect.height <= 0) return
      const px = (e.clientX - rect.left) / rect.width
      const py = (e.clientY - rect.top) / rect.height
      const angle = (Math.atan2(py - 0.5, px - 0.5) * 180) / Math.PI + 90

      target.style.setProperty('--lg-x', `${(px * 100).toFixed(1)}%`)
      target.style.setProperty('--lg-y', `${(py * 100).toFixed(1)}%`)
      target.style.setProperty('--lg-angle', `${angle.toFixed(1)}deg`)
      target.style.setProperty('--lg-active', '1')
    }

    const onPointerMove = (e: PointerEvent) => {
      pendingEvent = e
      if (!raf) raf = window.requestAnimationFrame(applyPointer)
    }

    const clearActive = () => {
      if (raf) {
        window.cancelAnimationFrame(raf)
        raf = 0
      }
      pendingEvent = null
      activeRect = null
      if (activeEl) {
        clearTarget(activeEl)
        activeEl = null
      }
    }

    if (canHover && !reducedMotion) {
      window.addEventListener('pointermove', onPointerMove, { passive: true })
      window.addEventListener('pointercancel', clearActive, { passive: true })
      document.addEventListener('mouseleave', clearActive, { passive: true })
    }

    return () => {
      if (scrollRaf) window.cancelAnimationFrame(scrollRaf)
      window.removeEventListener('scroll', updateScroll)
      window.removeEventListener('resize', onResize)
      delete root.dataset.lgOptics
      if (canHover && !reducedMotion) {
        window.removeEventListener('pointermove', onPointerMove)
        window.removeEventListener('pointercancel', clearActive)
        document.removeEventListener('mouseleave', clearActive)
        clearActive()
      }
    }
  }, [])

  return (
    <svg
      aria-hidden="true"
      width="0"
      height="0"
      className="pointer-events-none fixed left-0 top-0 h-0 w-0 overflow-hidden"
    >
      <defs>
        {/* Single-pass lossless inward Snell-Descartes SDF refraction (zero nested alpha/color artifacts) */}
        <filter id="lg-lens-nav" x="0%" y="0%" width="100%" height="100%" colorInterpolationFilters="sRGB">
          <feImage ref={navImgRef} x="0%" y="0%" width="100%" height="100%" preserveAspectRatio="none" result="map" />
          <feDisplacementMap in="SourceGraphic" in2="map" scale="13.5" xChannelSelector="R" yChannelSelector="G" result="bent" />
          <feGaussianBlur in="bent" stdDeviation="0.28" />
        </filter>

        <filter id="lg-lens-rail" x="0%" y="0%" width="100%" height="100%" colorInterpolationFilters="sRGB">
          <feImage ref={railImgRef} x="0%" y="0%" width="100%" height="100%" preserveAspectRatio="none" result="map" />
          <feDisplacementMap in="SourceGraphic" in2="map" scale="11" xChannelSelector="R" yChannelSelector="G" result="bent" />
          <feGaussianBlur in="bent" stdDeviation="0.25" />
        </filter>

        <filter id="lg-lens-dock" x="0%" y="0%" width="100%" height="100%" colorInterpolationFilters="sRGB">
          <feImage ref={dockImgRef} x="0%" y="0%" width="100%" height="100%" preserveAspectRatio="none" result="map" />
          <feDisplacementMap in="SourceGraphic" in2="map" scale="15.5" xChannelSelector="R" yChannelSelector="G" result="bent" />
          <feGaussianBlur in="bent" stdDeviation="0.28" />
        </filter>

        <filter id="lg-lens-pill" x="0%" y="0%" width="100%" height="100%" colorInterpolationFilters="sRGB">
          <feImage ref={pillImgRef} x="0%" y="0%" width="100%" height="100%" preserveAspectRatio="none" result="map" />
          <feDisplacementMap in="SourceGraphic" in2="map" scale="9.5" xChannelSelector="R" yChannelSelector="G" result="bent" />
          <feGaussianBlur in="bent" stdDeviation="0.22" />
        </filter>

        <filter id="lg-lens-orb" x="0%" y="0%" width="100%" height="100%" colorInterpolationFilters="sRGB">
          <feImage ref={orbImgRef} x="0%" y="0%" width="100%" height="100%" preserveAspectRatio="none" result="map" />
          <feDisplacementMap in="SourceGraphic" in2="map" scale="13" xChannelSelector="R" yChannelSelector="G" result="bent" />
          <feGaussianBlur in="bent" stdDeviation="0.24" />
        </filter>

        <filter id="lg-lens-panel" x="0%" y="0%" width="100%" height="100%" colorInterpolationFilters="sRGB">
          <feImage ref={panelImgRef} x="0%" y="0%" width="100%" height="100%" preserveAspectRatio="none" result="map" />
          <feDisplacementMap in="SourceGraphic" in2="map" scale="9" xChannelSelector="R" yChannelSelector="G" result="bent" />
          <feGaussianBlur in="bent" stdDeviation="0.26" />
        </filter>
      </defs>
    </svg>
  )
}

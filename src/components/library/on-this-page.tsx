'use client'

/**
 * "On this page" — scrollspy table of contents for the lesson reader.
 * Tracks the heading ids rendered by BlockRenderer and highlights the
 * section currently in view.
 */
import { useEffect, useState } from 'react'
import { ListTree } from 'lucide-react'

export function OnThisPage({ headings }: { headings: { text: string; id: string }[] }) {
  const [active, setActive] = useState<string | null>(headings[0]?.id ?? null)

  useEffect(() => {
    if (headings.length === 0) return
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(e.target.id)
        }
      },
      { rootMargin: '-15% 0px -70% 0px', threshold: 0 },
    )
    for (const h of headings) {
      const el = document.getElementById(h.id)
      if (el) observer.observe(el)
    }
    return () => observer.disconnect()
  }, [headings])

  if (headings.length < 2) return null

  return (
    <nav aria-label="On this page" className="glass-card sticky top-24 hidden max-h-[70vh] overflow-y-auto rounded-[24px] p-4 xl:block">
      <p className="mb-3 flex items-center gap-1.5 px-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
        <ListTree className="h-3.5 w-3.5" aria-hidden /> On this page
      </p>
      <ul className="space-y-0.5">
        {headings.map((h) => (
          <li key={h.id}>
            <a
              href={`#${h.id}`}
              onClick={(e) => {
                e.preventDefault()
                document.getElementById(h.id)?.scrollIntoView({ behavior: 'smooth' })
                setActive(h.id)
              }}
              className={`block rounded-xl px-3 py-1.5 text-sm leading-snug transition-all ${
                active === h.id
                  ? 'glass-thumb font-semibold text-foreground'
                  : 'text-muted-foreground hover:bg-black/[0.04] hover:text-foreground dark:hover:bg-white/[0.08]'
              }`}
            >
              {h.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}

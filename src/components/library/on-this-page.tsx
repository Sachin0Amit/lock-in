'use client'

/**
 * "On this page" — scrollspy table of contents for the lesson reader.
 * Tracks the heading ids rendered by BlockRenderer and highlights the
 * section currently in view.
 */
import { useEffect, useState } from 'react'
import { ListTree } from 'lucide-react'
import { cn } from '@/lib/utils'

export function OnThisPage({
  headings,
  label,
  className,
}: {
  headings: { text: string; id: string }[]
  label?: string
  className?: string
}) {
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
    <nav
      aria-label="On this page"
      className={cn(
        'glass-card max-h-[calc(100vh-1.75rem)] overflow-y-auto rounded-[22px] p-3.5',
        className,
      )}
    >
      <p className="mb-2.5 flex items-center gap-1.5 px-2 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
        <ListTree className="h-3.5 w-3.5 shrink-0" aria-hidden />
        <span className="truncate">{label ?? 'Chapter TOC'}</span>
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
              className={`block rounded-xl px-2.5 py-1.5 text-[13px] leading-snug transition-all duration-200 ${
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

'use client'

/** Scroll-linked reading progress bar — a gradient hairline that floats
 * directly beneath the glass header capsule on lesson pages. */
import { motion, useScroll, useSpring } from 'framer-motion'
import { useEffect } from 'react'

export function ReadingProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 30, mass: 0.4 })

  /* Reset when the component mounts on a new lesson. */
  useEffect(() => {
    scrollYProgress.set(0)
  }, [scrollYProgress])

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed left-1/2 top-[4.15rem] z-40 h-[3px] w-[min(90rem,calc(100vw-1.5rem))] -translate-x-1/2 overflow-hidden rounded-full"
    >
      <div className="absolute inset-0 rounded-full bg-foreground/10" />
      <motion.div
        style={{ scaleX }}
        className="h-full w-full origin-left rounded-full bg-gradient-to-r from-[oklch(0.60_0.19_258)] via-[oklch(0.62_0.19_285)] to-[oklch(0.70_0.19_330)]"
      />
    </div>
  )
}

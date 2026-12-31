'use client'

/** Scroll-linked reading progress bar, shown under the header on lesson pages. */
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
    <motion.div
      aria-hidden
      style={{ scaleX }}
      className="fixed left-0 right-0 top-0 z-50 h-[3px] origin-left bg-gradient-to-r from-[oklch(0.56_0.22_256)] via-[oklch(0.66_0.16_205)] to-[var(--book-green)] shadow-[0_0_12px_oklch(0.58_0.2_242/0.55)]"
    />
  )
}

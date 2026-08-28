'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { prefersReducedMotion } from '@/lib/motion'

interface ScrollRevealProps {
  children: React.ReactNode
  y?: number
  delay?: number
  duration?: number
  start?: string
}

export function ScrollReveal({
  children,
  y = 30,
  delay = 0,
  duration = 0.8,
  start = 'top 85%',
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!ref.current) return

    if (prefersReducedMotion()) {
      gsap.set(ref.current, { opacity: 1, y: 0 })
      return
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ref.current,
        { opacity: 0, y },
        {
          opacity: 1,
          y: 0,
          delay,
          duration,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: ref.current,
            start,
          },
        }
      )
    })

    return () => ctx.revert()
  }, [y, delay, duration, start])

  return <div ref={ref}>{children}</div>
}
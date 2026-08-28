'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { NAV_LINKS } from '@/lib/constants'
import { useLenis } from '@/components/animations/LenisProvider'
import { prefersReducedMotion } from '@/lib/motion'

export function Navbar() {
  const navRef = useRef<HTMLElement>(null)
  const lenisRef = useLenis()

  useEffect(() => {
    if (!navRef.current || prefersReducedMotion()) return
    gsap.fromTo(
      navRef.current,
      { y: -100, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out' }
    )
  }, [])

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault()
    const lenis = lenisRef?.current
    if (lenis) {
      lenis.scrollTo(href, { offset: -64, duration: 1.1 })
      return
    }
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <nav
      ref={navRef}
      className="sticky top-0 z-50 flex h-16 items-center px-6 bg-transparent relative"
    >
      <a
        href="#hero"
        onClick={(e) => handleNavClick(e, '#hero')}
        className="text-xl font-extrabold tracking-tight"
        style={{
          fontFamily: 'var(--font-display)',
          color: 'var(--color-accent)',
        }}
      >
        Mario
      </a>

      <ul className="hidden md:flex items-center gap-8 absolute left-1/2 -translate-x-1/2">
        {NAV_LINKS.map((link) => (
          <li key={link.href}>
            <a
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="text-sm transition-colors hover:text-[var(--color-accent)]"
              style={{ fontFamily: 'var(--font-body)', color: 'var(--color-body)' }}
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
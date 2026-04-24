'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import gsap from 'gsap'
import { HERO, SITE_META } from '@/lib/constants'
import { PillButton } from '@/components/ui/PillButton'
import { ArrowLink } from '@/components/ui/ArrowLink'
import { CubesBackground } from '@/components/animations/CubesBackground'

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const taglineRef = useRef<HTMLParagraphElement>(null)
  const ctaRef = useRef<HTMLDivElement>(null)
  const secondaryCtaRef = useRef<HTMLDivElement>(null)
  const photoRef = useRef<HTMLDivElement>(null)
  const [imgError, setImgError] = useState(false)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        taglineRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, delay: 0.6 }
      )
      gsap.fromTo(
        ctaRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.5, delay: 0.8 }
      )
      gsap.fromTo(
        secondaryCtaRef.current,
        { opacity: 0, x: 20 },
        { opacity: 1, x: 0, duration: 0.5, delay: 0.9 }
      )
      gsap.fromTo(
        photoRef.current,
        { x: -30, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.7, delay: 0.2 }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative min-h-screen flex items-center py-24 md:py-32"
    >
      <CubesBackground opacity={0.1} />
      <div className="relative z-10 max-w-6xl mx-auto px-6 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
          <div ref={photoRef} className="opacity-0 flex justify-center lg:justify-start">
            {!imgError ? (
              <Image
                src={HERO.image}
                alt={SITE_META.name}
                width={280}
                height={280}
                priority
                className="rounded-full object-cover"
                style={{ width: 'auto', height: 'auto', maxHeight: '280px' }}
                onError={() => setImgError(true)}
              />
            ) : (
              <div
                className="w-[280px] h-[280px] rounded-full flex items-center justify-center"
                style={{ background: 'var(--color-card-bg)' }}
              >
                <span
                  className="text-4xl font-bold"
                  style={{
                    fontFamily: 'var(--font-display)',
                    color: 'var(--color-card-text)',
                  }}
                >
                  M
                </span>
              </div>
            )}
          </div>
          <div className="lg:col-span-1">
            <h1 className="hero-heading">
              {HERO.heading.map((line, i) => (
                <span key={i} className="block">
                  {line === HERO.accentWord ? (
                    <span className="accent">{line}</span>
                  ) : (
                    line
                  )}
                </span>
              ))}
            </h1>
            <p
              ref={taglineRef}
              className="mt-4 text-lg opacity-0"
              style={{
                fontFamily: 'var(--font-body)',
                color: 'var(--color-body)',
              }}
            >
              {HERO.tagline}
            </p>
            <p
              className="mt-2 text-sm"
              style={{
                fontFamily: 'var(--font-body)',
                color: 'var(--color-body)',
              }}
            >
              {HERO.subTagline}
            </p>
            <div ref={ctaRef} className="mt-6 opacity-0">
              <PillButton variant="outline" href={HERO.cta.href}>
                {HERO.cta.label}
              </PillButton>
            </div>
          </div>
          <div
            ref={secondaryCtaRef}
            className="hidden lg:flex justify-end opacity-0"
          >
            <ArrowLink href={HERO.secondaryCta.href}>
              {HERO.secondaryCta.label}
            </ArrowLink>
          </div>
        </div>
      </div>
    </section>
  )
}
'use client'

import { useState } from 'react'
import Image from 'next/image'
import { ABOUT, HERO } from '@/lib/constants'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { ScrollReveal } from '@/components/animations/ScrollReveal'
import { Badge } from '@/components/ui/Badge'

export function AboutSection() {
  const [imgError, setImgError] = useState(false)

  return (
    <section id="about" className="py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading>{ABOUT.heading}</SectionHeading>
        <ScrollReveal>
          <div className="mt-8 flex flex-col md:flex-row gap-8 items-start">
            <div className="flex-shrink-0 flex justify-center md:justify-start">
              {!imgError ? (
                <Image
                  src={HERO.image}
                  alt="Mario Valentino Ardhana"
                  width={200}
                  height={200}
                  className="rounded-full object-cover"
                  style={{ width: 'auto', height: 'auto', maxHeight: '200px' }}
                  onError={() => setImgError(true)}
                />
              ) : (
                <div
                  className="w-[200px] h-[200px] rounded-full flex items-center justify-center flex-shrink-0"
                  style={{ background: 'var(--color-card-bg)' }}
                >
                  <span
                    className="text-3xl font-bold"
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
            <div className="flex-1">
              <p
                className="max-w-2xl text-lg leading-relaxed"
                style={{
                  fontFamily: 'var(--font-body)',
                  color: 'var(--color-body)',
                }}
              >
                {ABOUT.bio}
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                {ABOUT.focus.map((item) => (
                  <Badge key={item} variant="focus">
                    {item}
                  </Badge>
                ))}
              </div>
              <p
                className="mt-4 text-sm font-semibold"
                style={{
                  fontFamily: 'var(--font-body)',
                  color: 'var(--color-accent)',
                }}
              >
                {ABOUT.closing}
              </p>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
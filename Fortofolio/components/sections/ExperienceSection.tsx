'use client'

import { EXPERIENCE } from '@/lib/constants'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { ScrollReveal } from '@/components/animations/ScrollReveal'

export function ExperienceSection() {
  return (
    <section id="experience" className="py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading>{EXPERIENCE.heading}</SectionHeading>
        <div className="mt-10">
          {EXPERIENCE.items.map((item, i) => (
            <ScrollReveal key={i} y={30} delay={i * 0.15}>
              <div className="relative pl-8 border-l-2 pb-8" style={{ borderColor: 'var(--color-accent)' }}>
                <div
                  className="absolute left-0 top-0 w-4 h-4 rounded-full -translate-x-[9px]"
                  style={{ backgroundColor: 'var(--color-accent)' }}
                />
                <div>
                  <div className="flex flex-wrap items-baseline gap-3 mb-1">
                    <span
                      className="text-xs font-bold px-2 py-0.5 rounded"
                      style={{
                        fontFamily: 'var(--font-mono)',
                        backgroundColor: 'var(--color-accent)',
                        color: 'var(--color-accent-ink)',
                      }}
                    >
                      {item.type}
                    </span>
                    <h3
                      className="text-xl font-extrabold"
                      style={{
                        fontFamily: 'var(--font-display)',
                        color: 'var(--color-accent)',
                      }}
                    >
                      {item.title}
                    </h3>
                    {item.year && (
                      <span
                        className="text-sm font-semibold"
                        style={{ color: 'var(--color-accent-light)' }}
                      >
                        {item.year}
                      </span>
                    )}
                  </div>
                  <p
                    className="text-sm font-medium mb-2"
                    style={{ color: 'var(--color-accent-light)' }}
                  >
                    {item.role}
                  </p>
                  <p
                    className="text-sm leading-relaxed"
                    style={{
                      fontFamily: 'var(--font-body)',
                      color: 'var(--color-body)',
                    }}
                  >
                    {item.description}
                  </p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
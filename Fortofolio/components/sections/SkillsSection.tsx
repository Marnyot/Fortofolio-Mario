'use client'

import { SKILLS } from '@/lib/constants'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { ScrollReveal } from '@/components/animations/ScrollReveal'
import { Badge } from '@/components/ui/Badge'

export function SkillsSection() {
  return (
    <section id="skills" className="py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading>{SKILLS.heading}</SectionHeading>
        <div
          className="mt-10 grid grid-cols-1 gap-x-8 gap-y-10 md:grid-cols-4 md:divide-x"
          style={{ borderColor: 'var(--color-glass-border)' }}
        >
          {SKILLS.categories.map((category, i) => (
            <ScrollReveal key={category.title} delay={i * 0.12}>
              <div
                className="border-t pt-5 first:pl-0 md:pl-6"
                style={{ borderColor: 'var(--color-glass-border)' }}
              >
                <h3
                  className="text-xs font-semibold uppercase tracking-[0.14em] mb-4"
                  style={{
                    fontFamily: 'var(--font-mono)',
                    color: 'var(--color-accent)',
                  }}
                >
                  {category.title}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <Badge key={skill} variant="skill">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}

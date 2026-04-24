'use client'

import { SKILLS } from '@/lib/constants'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { ScrollReveal } from '@/components/animations/ScrollReveal'
import { GlassCard } from '@/components/ui/GlassCard'
import { Badge } from '@/components/ui/Badge'

export function SkillsSection() {
  return (
    <section id="skills" className="py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading>{SKILLS.heading}</SectionHeading>
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
          {SKILLS.categories.map((category, i) => (
            <ScrollReveal key={category.title} delay={i * 0.15}>
              <GlassCard>
                <h3
                  className="text-lg font-bold mb-4"
                  style={{
                    fontFamily: 'var(--font-display)',
                    color: 'var(--color-card-text)',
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
              </GlassCard>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
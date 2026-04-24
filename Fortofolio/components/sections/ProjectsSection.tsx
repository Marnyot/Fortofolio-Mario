'use client'

import Image from 'next/image'
import { PROJECTS } from '@/lib/constants'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { ScrollReveal } from '@/components/animations/ScrollReveal'
import { GlassCard } from '@/components/ui/GlassCard'
import { Badge } from '@/components/ui/Badge'

export function ProjectsSection() {
  return (
    <section id="work" className="py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading>{PROJECTS.heading}</SectionHeading>
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
          {PROJECTS.items.map((project, i) => (
            <ScrollReveal key={project.name} delay={i * 0.2}>
              <GlassCard>
                <div className="flex flex-col gap-4">
                  {project.screenshot && (
                    <div className="relative w-full aspect-video rounded-lg overflow-hidden">
                      <Image
                        src={project.screenshot}
                        alt={project.name}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, 50vw"
                      />
                    </div>
                  )}
                  {'screenshots' in project && project.screenshots && project.screenshots.length > 1 && (
                    <div className="flex gap-2 overflow-x-auto">
                      {project.screenshots.map((src: string, idx: number) => (
                        <div key={src} className="relative w-24 h-16 rounded flex-shrink-0 overflow-hidden">
                          <Image
                            src={src}
                            alt={`${project.name} screenshot ${idx + 1}`}
                            fill
                            className="object-cover"
                            sizes="96px"
                          />
                        </div>
                      ))}
                    </div>
                  )}
                  <h3
                    className="text-xl font-bold"
                    style={{
                      fontFamily: 'var(--font-display)',
                      color: 'var(--color-card-text)',
                    }}
                  >
                    {project.name}
                  </h3>
                  <p
                    className="text-sm"
                    style={{
                      fontFamily: 'var(--font-body)',
                      color: 'var(--color-card-text)',
                      opacity: 0.8,
                    }}
                  >
                    {project.tagline}
                  </p>
                  <Badge variant="focus">{project.role}</Badge>
                  <div className="flex flex-wrap gap-2 mt-1">
                    {project.stack.map((tech) => (
                      <Badge key={tech} variant="tech">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                  <div className="flex flex-wrap gap-3 mt-2">
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm underline"
                        style={{
                          fontFamily: 'var(--font-mono)',
                          color: 'var(--color-accent-light)',
                        }}
                      >
                        GitHub ↗
                      </a>
                    )}
                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm underline"
                        style={{
                          fontFamily: 'var(--font-mono)',
                          color: 'var(--color-accent-light)',
                        }}
                      >
                        Demo ↗
                      </a>
                    )}
                  </div>
                  {project.status && (
                    <span
                      className="text-xs uppercase tracking-wider mt-1"
                      style={{
                        color: 'var(--color-accent-light)',
                        fontFamily: 'var(--font-mono)',
                      }}
                    >
                      {project.status}
                    </span>
                  )}
                </div>
              </GlassCard>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
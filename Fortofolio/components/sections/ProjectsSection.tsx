'use client'

import { useState } from 'react'
import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import { PROJECTS } from '@/lib/constants'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { ScrollReveal } from '@/components/animations/ScrollReveal'
import { Badge } from '@/components/ui/Badge'
import { cn } from '@/lib/utils'

function ProjectPreview({ name, screenshot }: { name: string; screenshot?: string }) {
  const [imgError, setImgError] = useState(false)

  if (!screenshot || imgError) {
    return (
      <div
        className="relative flex aspect-video w-full items-center justify-center overflow-hidden rounded-lg border"
        style={{
          borderColor: 'var(--color-glass-border)',
          backgroundColor: 'var(--color-card-bg)',
        }}
      >
        <span
          className="text-xs uppercase tracking-[0.14em]"
          style={{ fontFamily: 'var(--font-mono)', color: 'var(--color-body)' }}
        >
          Preview coming soon
        </span>
      </div>
    )
  }

  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-lg">
      <Image
        src={screenshot}
        alt={name}
        fill
        className="object-cover"
        sizes="(max-width: 768px) 100vw, 60vw"
        onError={() => setImgError(true)}
      />
    </div>
  )
}

export function ProjectsSection() {
  return (
    <section id="work" className="py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading>{PROJECTS.heading}</SectionHeading>
        <div className="mt-10 flex flex-col gap-20">
          {PROJECTS.items.map((project, i) => (
            <ScrollReveal key={project.name} delay={i * 0.1}>
              <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
                <div className={cn('lg:col-span-7', i % 2 === 1 && 'lg:order-2')}>
                  <ProjectPreview name={project.name} screenshot={project.screenshot} />
                </div>
                <div className={cn('lg:col-span-5', i % 2 === 1 && 'lg:order-1')}>
                  {project.status && (
                    <span
                      className="text-xs uppercase tracking-[0.14em]"
                      style={{
                        color: 'var(--color-accent)',
                        fontFamily: 'var(--font-mono)',
                      }}
                    >
                      {project.status}
                    </span>
                  )}
                  <h3
                    className="mt-2 text-2xl font-extrabold"
                    style={{
                      fontFamily: 'var(--font-display)',
                      color: 'var(--color-heading)',
                    }}
                  >
                    {project.name}
                  </h3>
                  <p
                    className="mt-3 text-base leading-relaxed"
                    style={{
                      fontFamily: 'var(--font-body)',
                      color: 'var(--color-body)',
                    }}
                  >
                    {project.tagline}
                  </p>
                  <p
                    className="mt-3 text-sm leading-relaxed"
                    style={{
                      fontFamily: 'var(--font-body)',
                      color: 'var(--color-body)',
                    }}
                  >
                    {project.problemSolved}
                  </p>
                  <Badge variant="focus" className="mt-4">
                    {project.role}
                  </Badge>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <Badge key={tech} variant="tech">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                  <div className="mt-5 flex flex-wrap gap-5">
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-sm font-medium"
                        style={{
                          fontFamily: 'var(--font-mono)',
                          color: 'var(--color-accent)',
                        }}
                      >
                        GitHub
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                    )}
                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-sm font-medium"
                        style={{
                          fontFamily: 'var(--font-mono)',
                          color: 'var(--color-accent)',
                        }}
                      >
                        Demo
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}

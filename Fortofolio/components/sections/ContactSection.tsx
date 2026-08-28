import { Mail, Link2, ArrowUpRight } from 'lucide-react'
import { CONTACT } from '@/lib/constants'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { ScrollReveal } from '@/components/animations/ScrollReveal'
import { CubesBackground } from '@/components/animations/CubesBackground'

// GitHub is a brand mark sourced from Simple Icons. LinkedIn's mark was pulled
// from that catalog (trademark takedown), so it falls back to a generic icon.
const simpleIconSlug: Record<string, string> = {
  Github: 'github',
}

export function ContactSection() {
  return (
    <section id="contact" className="relative py-24 md:py-32">
      <CubesBackground opacity={0.12} />
      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <span
          className="mb-3 block text-xs uppercase tracking-[0.25em]"
          style={{ fontFamily: 'var(--font-mono)', color: 'var(--color-accent)' }}
        >
          {'// get in touch'}
        </span>
        <SectionHeading>{CONTACT.heading}</SectionHeading>
        <ScrollReveal>
          <p
            className="mt-4 max-w-xl text-lg"
            style={{
              fontFamily: 'var(--font-body)',
              color: 'var(--color-body)',
            }}
          >
            {CONTACT.subtext}
          </p>

          <div className="mt-12 border-t" style={{ borderColor: 'var(--color-glass-border)' }}>
            {CONTACT.socials.map((social) => {
              const slug = simpleIconSlug[social.icon]
              return (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col gap-2 border-b py-6 transition-colors duration-300 hover:bg-[var(--color-card-bg)] sm:flex-row sm:items-center sm:justify-between sm:px-4"
                  style={{ borderColor: 'var(--color-glass-border)' }}
                >
                  <span
                    className="flex items-center gap-3 text-xs uppercase tracking-widest"
                    style={{ fontFamily: 'var(--font-mono)', color: 'var(--color-body)' }}
                  >
                    {slug ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={`https://cdn.simpleicons.org/${slug}/d4ff3d`}
                        alt=""
                        className="h-4 w-4"
                      />
                    ) : social.icon === 'Mail' ? (
                      <Mail className="h-4 w-4" style={{ color: 'var(--color-accent)' }} />
                    ) : (
                      <Link2 className="h-4 w-4" style={{ color: 'var(--color-accent)' }} />
                    )}
                    {social.label}
                  </span>

                  <span
                    className="flex items-center gap-2 text-base font-semibold transition-colors duration-300 md:text-lg"
                    style={{ fontFamily: 'var(--font-body)', color: 'var(--color-heading)' }}
                  >
                    {social.value}
                    <ArrowUpRight
                      className="h-5 w-5 shrink-0 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                      style={{ color: 'var(--color-accent)' }}
                    />
                  </span>
                </a>
              )
            })}
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}

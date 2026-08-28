'use client'

import { useState } from 'react'
import { Mail, Link2 } from 'lucide-react'
import { CONTACT } from '@/lib/constants'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { ScrollReveal } from '@/components/animations/ScrollReveal'
import { GlassCard } from '@/components/ui/GlassCard'
import { CubesBackground } from '@/components/animations/CubesBackground'

const FORMSPREE_FORM_ID = 'YOUR_FORM_ID' // TODO: Replace with real Formspree form ID

// GitHub is a brand mark sourced from Simple Icons. LinkedIn's mark was pulled
// from that catalog (trademark takedown), so it falls back to a generic icon.
const simpleIconSlug: Record<string, string> = {
  Github: 'github',
}

export function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  })
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('submitting')

    try {
      const res = await fetch(`https://formspree.io/f/${FORMSPREE_FORM_ID}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })

      if (res.ok) {
        setStatus('success')
        setFormData({ name: '', email: '', message: '' })
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  const inputStyle: React.CSSProperties = {
    borderColor: 'var(--color-glass-border)',
    backgroundColor: 'var(--color-card-bg)',
    color: 'var(--color-heading)',
  }

  return (
    <section id="contact" className="relative py-24 md:py-32">
      <CubesBackground opacity={0.12} />
      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <SectionHeading>{CONTACT.heading}</SectionHeading>
        <ScrollReveal>
          <p
            className="mt-4 text-lg"
            style={{
              fontFamily: 'var(--font-body)',
              color: 'var(--color-body)',
            }}
          >
            {CONTACT.subtext}
          </p>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-10">
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <input
                type="text"
                name="name"
                placeholder="Your name"
                required
                value={formData.name}
                onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
                className="rounded-lg border px-4 py-3 text-sm outline-none transition-colors placeholder:text-[var(--color-body)] focus:border-[var(--color-accent)]"
                style={inputStyle}
              />
              <input
                type="email"
                name="email"
                placeholder="Your email"
                required
                value={formData.email}
                onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
                className="rounded-lg border px-4 py-3 text-sm outline-none transition-colors placeholder:text-[var(--color-body)] focus:border-[var(--color-accent)]"
                style={inputStyle}
              />
              <textarea
                name="message"
                placeholder="Your message"
                required
                rows={5}
                value={formData.message}
                onChange={(e) => setFormData((prev) => ({ ...prev, message: e.target.value }))}
                className="resize-none rounded-lg border px-4 py-3 text-sm outline-none transition-colors placeholder:text-[var(--color-body)] focus:border-[var(--color-accent)]"
                style={inputStyle}
              />
              <button
                type="submit"
                disabled={status === 'submitting'}
                className="rounded-full px-6 py-3 text-sm font-semibold transition-colors disabled:opacity-50"
                style={{
                  backgroundColor: 'var(--color-accent)',
                  color: 'var(--color-accent-ink)',
                }}
              >
                {status === 'submitting' ? 'Sending...' : 'Send Message'}
              </button>

              {status === 'success' && (
                <p className="text-sm font-medium" style={{ color: 'var(--color-accent)' }}>
                  Message sent! I&apos;ll get back to you soon.
                </p>
              )}
              {status === 'error' && (
                <p className="text-sm font-medium" style={{ color: 'var(--color-heading)' }}>
                  Something went wrong. Please email me directly.
                </p>
              )}
            </form>

            <div className="flex flex-col gap-4">
              {CONTACT.socials.map((social) => {
                const slug = simpleIconSlug[social.icon]
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <GlassCard>
                      <div className="flex items-center gap-3 px-5 py-4">
                        {slug ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={`https://cdn.simpleicons.org/${slug}/d4ff3d`}
                            alt=""
                            className="h-6 w-6"
                          />
                        ) : social.icon === 'Mail' ? (
                          <Mail className="h-6 w-6" style={{ color: 'var(--color-accent)' }} />
                        ) : (
                          <Link2 className="h-6 w-6" style={{ color: 'var(--color-accent)' }} />
                        )}
                        <span
                          className="text-base font-semibold"
                          style={{
                            fontFamily: 'var(--font-body)',
                            color: 'var(--color-card-text)',
                          }}
                        >
                          {social.label}
                        </span>
                      </div>
                    </GlassCard>
                  </a>
                )
              })}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}

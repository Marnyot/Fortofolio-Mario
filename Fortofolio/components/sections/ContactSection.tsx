'use client'

import { useState } from 'react'
import { CONTACT } from '@/lib/constants'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { GlassCard } from '@/components/ui/GlassCard'
import { CubesBackground } from '@/components/animations/CubesBackground'
const FORMSPREE_FORM_ID = 'YOUR_FORM_ID' // TODO: Replace with real Formspree form ID

function GithubIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
    </svg>
  )
}

function LinkedinIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  )
}

function MailIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  )
}

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Github: GithubIcon,
  Linkedin: LinkedinIcon,
  Mail: MailIcon,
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

  return (
    <section id="contact" className="relative py-24 md:py-32">
      <CubesBackground opacity={0.08} />
      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <SectionHeading>{CONTACT.heading}</SectionHeading>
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
              className="rounded-lg border px-4 py-3 text-sm outline-none focus:ring-2"
              style={{
                borderColor: 'var(--color-glass-border)',
                backgroundColor: 'var(--color-bg)',
                color: 'var(--color-heading)',
              }}
            />
            <input
              type="email"
              name="email"
              placeholder="Your email"
              required
              value={formData.email}
              onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
              className="rounded-lg border px-4 py-3 text-sm outline-none focus:ring-2"
              style={{
                borderColor: 'var(--color-glass-border)',
                backgroundColor: 'var(--color-bg)',
                color: 'var(--color-heading)',
              }}
            />
            <textarea
              name="message"
              placeholder="Your message"
              required
              rows={5}
              value={formData.message}
              onChange={(e) => setFormData((prev) => ({ ...prev, message: e.target.value }))}
              className="rounded-lg border px-4 py-3 text-sm outline-none focus:ring-2 resize-none"
              style={{
                borderColor: 'var(--color-glass-border)',
                backgroundColor: 'var(--color-bg)',
                color: 'var(--color-heading)',
              }}
            />
            <button
              type="submit"
              disabled={status === 'submitting'}
              className="rounded-full px-6 py-3 text-sm font-semibold transition-colors disabled:opacity-50"
              style={{
                backgroundColor: 'var(--color-accent)',
                color: '#fff',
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
              const Icon = iconMap[social.icon]
              return (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <GlassCard>
                    <div className="flex items-center gap-3 px-5 py-4">
                      {Icon && (
                        <Icon className="w-6 h-6 text-purple-400" />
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
      </div>
    </section>
  )
}
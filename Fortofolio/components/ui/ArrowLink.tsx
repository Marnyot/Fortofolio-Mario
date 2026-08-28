import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'

interface ArrowLinkProps {
  href: string
  children: React.ReactNode
  className?: string
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void
}

export function ArrowLink({ href, children, className, onClick }: ArrowLinkProps) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className={`group inline-flex items-center gap-2 text-lg uppercase font-extrabold transition-colors duration-300 ${className ?? ''}`}
      style={{
        fontFamily: 'var(--font-display)',
        color: 'var(--color-heading)',
      }}
      onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--color-accent)')}
      onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--color-heading)')}
    >
      {children}
      <ArrowUpRight className="h-6 w-6 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
    </Link>
  )
}
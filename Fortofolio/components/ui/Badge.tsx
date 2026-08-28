import { cn } from '@/lib/utils'
import { cva, type VariantProps } from 'class-variance-authority'

const badgeVariants = cva(
  'inline-flex items-center rounded-full px-3 py-1 text-xs font-medium',
  {
    variants: {
      variant: {
        skill: '',
        tech: '',
        focus: '',
      },
    },
    defaultVariants: {
      variant: 'tech',
    },
  }
)

interface BadgeProps extends VariantProps<typeof badgeVariants> {
  children: React.ReactNode
  className?: string
}

export function Badge({ children, variant = 'tech', className }: BadgeProps) {
  const variantStyles: Record<string, React.CSSProperties> = {
    skill: {
      backgroundColor: 'var(--color-card-bg)',
      color: 'var(--color-accent-light)',
      fontFamily: 'var(--font-mono)',
    },
    tech: {
      backgroundColor: 'var(--color-card-bg)',
      color: 'var(--color-card-text)',
    },
    focus: {
      backgroundColor: 'var(--color-accent)',
      color: 'var(--color-accent-ink)',
      fontWeight: 700,
      fontFamily: 'var(--font-display)',
    },
  }

  return (
    <span
      className={cn(badgeVariants({ variant }), className)}
      style={variantStyles[variant ?? 'tech']}
    >
      {children}
    </span>
  )
}
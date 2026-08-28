import { cn } from '@/lib/utils'
import { cva, type VariantProps } from 'class-variance-authority'
import Link from 'next/link'

const pillButtonVariants = cva(
  'inline-flex items-center justify-center rounded-full px-6 py-2.5 text-sm font-medium transition-all duration-300 cursor-pointer',
  {
    variants: {
      variant: {
        outline:
          'border-2 bg-transparent hover:bg-[var(--color-accent)] hover:text-[var(--color-accent-ink)]',
        filled:
          'text-[var(--color-accent-ink)]',
      },
    },
    defaultVariants: {
      variant: 'outline',
    },
  }
)

interface PillButtonProps extends VariantProps<typeof pillButtonVariants> {
  children: React.ReactNode
  href?: string
  className?: string
}

export function PillButton({
  children,
  variant = 'outline',
  href,
  className,
}: PillButtonProps) {
  const style =
    variant === 'outline'
      ? { borderColor: 'var(--color-accent)', color: 'var(--color-accent)' }
      : { backgroundColor: 'var(--color-accent)' }

  if (href) {
    return (
      <Link
        href={href}
        className={cn(pillButtonVariants({ variant }), className)}
        style={style}
      >
        {children}
      </Link>
    )
  }

  return (
    <button
      className={cn(pillButtonVariants({ variant }), className)}
      style={style}
    >
      {children}
    </button>
  )
}
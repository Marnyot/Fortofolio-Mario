'use client'

import ScrollFloat from '@/components/ScrollFloat'

interface SectionHeadingProps {
  children: React.ReactNode
  className?: string
}

export function SectionHeading({ children, className }: SectionHeadingProps) {
  return (
    <ScrollFloat
      textClassName={`uppercase ${className ?? ''}`}
      animationDuration={1}
    >
      {children}
    </ScrollFloat>
  )
}
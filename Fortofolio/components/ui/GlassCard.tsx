'use client'

import { cn } from '@/lib/utils'
import GlareHover from '@/components/GlareHover'

interface GlassCardProps {
  children: React.ReactNode
  className?: string
}

export function GlassCard({ children, className }: GlassCardProps) {
  return (
    <GlareHover
      width="100%"
      height="auto"
      background="var(--color-card-bg)"
      borderRadius="16px"
      borderColor="rgba(255, 255, 255, 0.08)"
      glareColor="#FFFFFF"
      glareOpacity={0.06}
      className={cn(className)}
    >
      <div className="dark-card p-6 md:p-8">{children}</div>
    </GlareHover>
  )
}
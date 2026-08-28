'use client'

import dynamic from 'next/dynamic'
import { prefersReducedMotion } from '@/lib/motion'

const Cubes = dynamic(() => import('@/components/Cubes').then((mod) => mod.default), {
  ssr: false,
  loading: () => null,
})

interface CubesBackgroundProps {
  opacity?: number
}

export function CubesBackground({ opacity = 0.18 }: CubesBackgroundProps) {
  if (prefersReducedMotion()) return null

  return (
    <div
      className="absolute inset-0 pointer-events-none overflow-hidden"
      style={{ opacity }}
    >
      <Cubes
        faceColor="#161614"
        borderStyle="1px solid rgba(255, 255, 255, 0.1)"
        rippleColor="#d4ff3d"
        autoAnimate
      />
    </div>
  )
}
'use client'

import dynamic from 'next/dynamic'

const Cubes = dynamic(() => import('@/components/Cubes').then((mod) => mod.default), {
  ssr: false,
  loading: () => null,
})

interface CubesBackgroundProps {
  opacity?: number
}

export function CubesBackground({ opacity = 0.1 }: CubesBackgroundProps) {
  return (
    <div
      className="absolute inset-0 pointer-events-none overflow-hidden"
      style={{ opacity }}
    >
      <Cubes />
    </div>
  )
}
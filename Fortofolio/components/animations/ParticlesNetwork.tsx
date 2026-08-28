'use client'

import { useMemo } from 'react'
import { Particles, ParticlesProvider, type ParticlesPluginRegistrar } from '@tsparticles/react'
import { loadSlim } from '@tsparticles/slim'
import type { ISourceOptions } from '@tsparticles/engine'
import { prefersReducedMotion } from '@/lib/motion'

const initEngine: ParticlesPluginRegistrar = async (engine) => {
  await loadSlim(engine)
}

export function ParticlesNetwork() {
  const options = useMemo<ISourceOptions>(
    () => ({
      fullScreen: { enable: false },
      background: { color: { value: 'transparent' } },
      fpsLimit: 60,
      detectRetina: true,
      particles: {
        number: { value: 32, density: { enable: true, width: 864, height: 1152 } },
        color: { value: '#d4ff3d' },
        opacity: { value: 0.6 },
        size: { value: { min: 1.5, max: 3.5 } },
        links: {
          enable: true,
          distance: 160,
          color: '#d4ff3d',
          opacity: 0.35,
          width: 1,
        },
        move: {
          enable: !prefersReducedMotion(),
          speed: 0.5,
          direction: 'none',
          random: true,
          straight: false,
          outModes: { default: 'bounce' },
        },
      },
      interactivity: {
        events: { onHover: { enable: false }, onClick: { enable: false } },
      },
    }),
    []
  )

  return (
    <ParticlesProvider init={initEngine}>
      <Particles id="hero-network-particles" className="h-full w-full" options={options} />
    </ParticlesProvider>
  )
}

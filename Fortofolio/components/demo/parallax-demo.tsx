import { ParallaxComponent } from '@/components/ui/parallax-scrolling'

export default function ParallaxDemo() {
  return (
    <>
      <ParallaxComponent />
      <div className="py-6 text-center">
        <p className="text-xs" style={{ color: 'var(--color-body)' }}>
          Scroll technique inspired by{' '}
          <a
            target="_blank"
            rel="noopener noreferrer"
            href="https://www.osmo.supply/"
            className="underline"
            style={{ color: 'var(--color-accent)' }}
          >
            Osmo
          </a>
        </p>
      </div>
    </>
  )
}

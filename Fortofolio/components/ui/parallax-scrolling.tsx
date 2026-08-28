"use client"

import React, { useEffect, useRef, useState } from "react"
import Image from "next/image"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { HERO, SITE_META } from "@/lib/constants"
import { ArrowLink } from "@/components/ui/ArrowLink"
import { useLenis } from "@/components/animations/LenisProvider"
import { prefersReducedMotion } from "@/lib/motion"

export function ParallaxComponent() {
  const parallaxRef = useRef<HTMLDivElement>(null)
  const headingRef = useRef<HTMLHeadingElement>(null)
  const taglineRef = useRef<HTMLParagraphElement>(null)
  const secondaryCtaRef = useRef<HTMLDivElement>(null)
  const photoRef = useRef<HTMLDivElement>(null)
  const [imgError, setImgError] = useState(false)
  const lenisRef = useLenis()

  const scrollToWork = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()
    const lenis = lenisRef?.current
    if (lenis) {
      lenis.scrollTo(HERO.secondaryCta.href, { offset: -64, duration: 1.1 })
      return
    }
    document.querySelector(HERO.secondaryCta.href)?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)

    const triggerElement = parallaxRef.current?.querySelector<HTMLElement>(
      "[data-parallax-layers]"
    )
    if (!triggerElement) return

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: triggerElement,
          start: "0% 0%",
          end: "100% 0%",
          scrub: 0,
        },
      })

      const layers = [
        { layer: "1", yPercent: 70 },
        { layer: "2", yPercent: 55 },
        { layer: "4", yPercent: 10 },
      ]

      layers.forEach((layerObj, idx) => {
        tl.to(
          triggerElement.querySelectorAll(
            `[data-parallax-layer="${layerObj.layer}"]`
          ),
          { yPercent: layerObj.yPercent, ease: "none" },
          idx === 0 ? undefined : "<"
        )
      })

      if (prefersReducedMotion()) {
        gsap.set(
          [headingRef.current, taglineRef.current, secondaryCtaRef.current, photoRef.current],
          { opacity: 1, x: 0, y: 0 }
        )
        return
      }

      gsap.fromTo(
        headingRef.current,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, ease: "power3.out" }
      )
      gsap.fromTo(
        taglineRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, delay: 0.5 }
      )
      gsap.fromTo(
        secondaryCtaRef.current,
        { opacity: 0, x: 20 },
        { opacity: 1, x: 0, duration: 0.5, delay: 0.7 }
      )
      gsap.fromTo(
        photoRef.current,
        { x: -30, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.7, delay: 0.2 }
      )
    }, parallaxRef)

    // Scoped to this component's own timeline/trigger only — never
    // ScrollTrigger.getAll(), which would also kill every other
    // scroll-reveal running elsewhere on the page.
    return () => ctx.revert()
  }, [])

  return (
    <div className="relative" ref={parallaxRef}>
      <section className="relative" id="hero">
        <div data-parallax-layers className="relative h-[250vh]">
          <div
            className="sticky top-0 h-[100dvh] w-full overflow-hidden"
            style={{ backgroundColor: "var(--color-bg)" }}
          >
            <div className="relative h-full w-full">
              <div
                className="absolute inset-x-0 top-0 z-10 h-1.5"
                style={{ backgroundColor: "var(--color-accent)" }}
              />

              <Image
                src="/assets/parallax/layer-1.webp"
                alt=""
                fill
                priority
                quality={90}
                data-parallax-layer="1"
                className="pointer-events-none object-cover object-center"
              />
              <Image
                src="/assets/parallax/layer-2.webp"
                alt=""
                fill
                priority
                quality={90}
                data-parallax-layer="2"
                className="pointer-events-none object-cover object-center"
              />
              <Image
                src="/assets/parallax/layer-4.webp"
                alt=""
                fill
                priority
                quality={90}
                data-parallax-layer="4"
                className="pointer-events-none object-cover object-center"
              />

              <div className="absolute inset-0 z-20 flex items-center pt-20 pb-24 md:pt-24 md:pb-32">
                <div className="max-w-7xl mx-auto px-6 w-full">
                  <div className="flex flex-col items-center gap-6 lg:flex-row lg:items-center lg:justify-between lg:gap-8">
                    <h1 ref={headingRef} className="hero-heading order-1 opacity-0">
                      {HERO.heading.map((line, i) => (
                        <span key={i} className="block">
                          {line === HERO.accentWord ? (
                            <span className="accent">{line}</span>
                          ) : (
                            line
                          )}
                        </span>
                      ))}
                    </h1>

                    <div
                      ref={photoRef}
                      className="order-2 flex shrink-0 justify-center opacity-0 lg:justify-end"
                    >
                      {!imgError ? (
                        <div className="relative aspect-square w-[clamp(9rem,20vw,20rem)] overflow-hidden rounded-full">
                          <Image
                            src={HERO.image}
                            alt={SITE_META.name}
                            fill
                            priority
                            quality={90}
                            sizes="(min-width: 1024px) 20vw, 40vw"
                            className="object-cover"
                            onError={() => setImgError(true)}
                          />
                        </div>
                      ) : (
                        <div
                          className="flex aspect-square w-[clamp(9rem,20vw,20rem)] items-center justify-center rounded-full"
                          style={{ background: "var(--color-card-bg)" }}
                        >
                          <span
                            className="text-4xl font-bold"
                            style={{
                              fontFamily: "var(--font-display)",
                              color: "var(--color-card-text)",
                            }}
                          >
                            M
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  <div
                    className="mt-8 max-w-xl border-t pt-6"
                    style={{ borderColor: "var(--color-glass-border)" }}
                  >
                    <p
                      ref={taglineRef}
                      className="text-base leading-relaxed opacity-0"
                      style={{
                        fontFamily: "var(--font-body)",
                        color: "var(--color-body)",
                      }}
                    >
                      {HERO.tagline} {HERO.subTagline}
                    </p>
                    <div className="mt-6 flex flex-wrap items-center gap-6">
                      <div ref={secondaryCtaRef} className="opacity-0">
                        <ArrowLink href={HERO.secondaryCta.href} onClick={scrollToWork}>
                          {HERO.secondaryCta.label}
                        </ArrowLink>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div
                className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-40"
                style={{
                  background:
                    "linear-gradient(to bottom, transparent, var(--color-bg))",
                }}
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

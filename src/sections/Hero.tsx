import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ArrowRight } from 'lucide-react'

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const subtitleRef = useRef<HTMLParagraphElement>(null)
  const ctaRef = useRef<HTMLDivElement>(null)
  const imageRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Title animation - word by word
      const words = titleRef.current?.querySelectorAll('.word')
      if (words) {
        gsap.fromTo(
          words,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            stagger: 0.08,
            ease: 'power2.out',
            delay: 0.3,
          }
        )
      }

      // Subtitle animation
      gsap.fromTo(
        subtitleRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out', delay: 0.8 }
      )

      // CTA animation
      gsap.fromTo(
        ctaRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out', delay: 1 }
      )

      // Image animation
      gsap.fromTo(
        imageRef.current,
        { opacity: 0, scale: 0.95 },
        { opacity: 1, scale: 1, duration: 1.2, ease: 'power2.out', delay: 0.5 }
      )

      // Crosshair decorations
      gsap.fromTo(
        '.crosshair-deco',
        { opacity: 0, scale: 0 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.4,
          stagger: 0.1,
          ease: 'back.out(2)',
          delay: 1.2,
        }
      )
    }, heroRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative min-h-screen pt-20 md:pt-24 overflow-hidden"
    >
      {/* Crosshair Decorations */}
      <div className="crosshair-deco absolute top-32 left-[10%] opacity-0" />
      <div className="crosshair-deco absolute top-48 right-[15%] opacity-0" />
      <div className="crosshair-deco absolute bottom-32 left-[20%] opacity-0" />
      <div className="crosshair-deco absolute bottom-48 right-[10%] opacity-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <div className="relative">
            {/* Corner Brackets */}
            <div className="absolute -top-4 -left-4 w-6 h-6 border-l-2 border-t-2 border-ink" />
            <div className="absolute -top-4 -right-4 w-6 h-6 border-r-2 border-t-2 border-ink" />
            <div className="absolute -bottom-4 -left-4 w-6 h-6 border-l-2 border-b-2 border-ink" />
            <div className="absolute -bottom-4 -right-4 w-6 h-6 border-r-2 border-b-2 border-ink" />

            <h1
              ref={titleRef}
              className="headline-serif text-4xl sm:text-5xl lg:text-6xl xl:text-7xl mb-6"
            >
              <span className="word inline-block">End</span>{' '}
              <span className="word inline-block highlight-cyan">Shadow IT</span>
              <br />
              <span className="word inline-block">&</span>{' '}
              <span className="word inline-block highlight-cyan">Shadow AI</span>
              <br />
              <span className="word inline-block">Before</span>{' '}
              <span className="word inline-block">They</span>{' '}
              <span className="word inline-block">Spread</span>
            </h1>

            <p
              ref={subtitleRef}
              className="text-base md:text-lg text-ink/70 max-w-lg mb-8 leading-relaxed opacity-0"
            >
              RRR automatically detects unauthorized SaaS and AI tools across your
              organization—giving IT, Security, and Compliance teams early visibility
              without slowing teams down.
            </p>

            <div ref={ctaRef} className="flex flex-wrap gap-4 opacity-0">
              <button className="btn-editorial-filled">
                Request a Demo
                <ArrowRight className="w-4 h-4" />
              </button>
              <button className="btn-editorial">See How It Works</button>
            </div>
          </div>

          {/* Right Content - Isometric Illustration */}
          <div ref={imageRef} className="relative opacity-0">
            {/* Corner Brackets */}
            <div className="absolute -top-4 -left-4 w-8 h-8 border-l-2 border-t-2 border-ink" />
            <div className="absolute -top-4 -right-4 w-8 h-8 border-r-2 border-t-2 border-ink" />
            <div className="absolute -bottom-4 -left-4 w-8 h-8 border-l-2 border-b-2 border-ink" />
            <div className="absolute -bottom-4 -right-4 w-8 h-8 border-r-2 border-b-2 border-ink" />

            <div className="border border-ink p-4 md:p-8 bg-cream">
              <img
                src="/hero-iso.png"
                alt="Risk Assessment System"
                className="w-full h-auto"
              />
            </div>

            {/* Technical Labels */}
            <div className="absolute -bottom-8 left-4 label-mono">
              FIG. 01 — RISK ASSESSMENT
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
        <div className="w-10 h-10 border border-ink rounded-full flex items-center justify-center animate-bounce">
          <ArrowRight className="w-4 h-4 rotate-90" />
        </div>
      </div>
    </section>
  )
}

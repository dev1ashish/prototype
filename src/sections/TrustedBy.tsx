import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const companies = [
  'TechCorp',
  'InnovateLabs',
  'DataFlow',
  'CloudNine',
  'SecureNet',
  'AI Dynamics',
  'ByteScale',
  'NexGen Systems',
]

export default function TrustedBy() {
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.trusted-content',
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 85%',
          },
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="py-16 md:py-20 relative">
      {/* Section Line */}
      <div className="absolute top-0 left-0 right-0 section-line" />
      <div className="absolute bottom-0 left-0 right-0 section-line" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="trusted-content opacity-0">
          <p className="label-mono text-center mb-8">TRUSTED BY LEADING COMPANIES</p>

          {/* Logo Marquee */}
          <div className="relative overflow-hidden">
            <div className="flex animate-marquee">
              {[...companies, ...companies].map((company, index) => (
                <div
                  key={`${company}-${index}`}
                  className="flex-shrink-0 mx-8 md:mx-12"
                >
                  <div className="border border-ink/30 px-6 py-3 hover:border-ink transition-colors">
                    <span className="font-serif text-lg text-ink/70 whitespace-nowrap">
                      {company}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

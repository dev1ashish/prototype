import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Calendar, Mail } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

export default function CTA() {
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.cta-content',
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
          },
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="section-container relative">
      {/* Crosshair Decorations */}
      <div className="crosshair-deco absolute top-20 right-[5%]" />
      <div className="crosshair-deco absolute bottom-24 left-[10%]" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="cta-content opacity-0">
          {/* Corner Brackets */}
          <div className="relative">
            <div className="absolute -top-4 -left-4 w-8 h-8 border-l-2 border-t-2 border-ink" />
            <div className="absolute -top-4 -right-4 w-8 h-8 border-r-2 border-t-2 border-ink" />
            <div className="absolute -bottom-4 -left-4 w-8 h-8 border-l-2 border-b-2 border-ink" />
            <div className="absolute -bottom-4 -right-4 w-8 h-8 border-r-2 border-b-2 border-ink" />

            <div className="border border-ink p-8 md:p-12 bg-cream text-center">
              <span className="label-mono block mb-4">GET STARTED</span>

              <h2 className="headline-serif text-3xl sm:text-4xl lg:text-5xl mb-6">
                Ready to End Shadow IT &{' '}
                <span className="highlight-cyan">Shadow AI</span>?
              </h2>

              <p className="text-ink/70 leading-relaxed max-w-2xl mx-auto mb-8">
                Join hundreds of companies that have gained complete visibility
                into their SaaS and AI tool landscape. Get your first assessment
                report in under 24 hours.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
                <button className="btn-editorial-filled w-full sm:w-auto">
                  <Calendar className="w-4 h-4" />
                  Schedule a Demo
                </button>
                <button className="btn-editorial w-full sm:w-auto">
                  <Mail className="w-4 h-4" />
                  Contact Sales
                </button>
              </div>

              {/* Trust Indicators */}
              <div className="flex flex-wrap items-center justify-center gap-6 pt-6 border-t border-ink/20">
                <div className="flex items-center gap-2 text-sm text-ink/60">
                  <div className="w-2 h-2 bg-cyan" />
                  Free 14-day trial
                </div>
                <div className="flex items-center gap-2 text-sm text-ink/60">
                  <div className="w-2 h-2 bg-cyan" />
                  No credit card required
                </div>
                <div className="flex items-center gap-2 text-sm text-ink/60">
                  <div className="w-2 h-2 bg-cyan" />
                  Setup in minutes
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

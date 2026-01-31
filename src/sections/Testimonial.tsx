import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Quote } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

export default function Testimonial() {
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.testimonial-content',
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
      <div className="crosshair-deco absolute top-24 left-[10%]" />
      <div className="crosshair-deco absolute bottom-32 right-[5%]" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="testimonial-content opacity-0">
          {/* Section Label */}
          <div className="text-center mb-12">
            <span className="label-mono">CUSTOMER STORY</span>
          </div>

          {/* Quote Card */}
          <div className="relative">
            {/* Corner Brackets */}
            <div className="absolute -top-4 -left-4 w-8 h-8 border-l-2 border-t-2 border-ink" />
            <div className="absolute -top-4 -right-4 w-8 h-8 border-r-2 border-t-2 border-ink" />
            <div className="absolute -bottom-4 -left-4 w-8 h-8 border-l-2 border-b-2 border-ink" />
            <div className="absolute -bottom-4 -right-4 w-8 h-8 border-r-2 border-b-2 border-ink" />

            <div className="border border-ink p-8 md:p-12 bg-cream">
              {/* Quote Icon */}
              <div className="mb-6">
                <Quote className="w-10 h-10 text-cyan" strokeWidth={1} />
              </div>

              {/* Quote Text */}
              <blockquote className="font-serif text-2xl md:text-3xl lg:text-4xl leading-snug mb-8">
                RRR helped us discover{' '}
                <span className="highlight-cyan">47 shadow AI tools</span> in the
                first week. We went from blind to fully visible in days, not
                months.
              </blockquote>

              {/* Author */}
              <div className="flex items-center gap-4 pt-6 border-t border-ink/20">
                <div className="w-12 h-12 border border-ink flex items-center justify-center">
                  <span className="font-serif text-lg">SK</span>
                </div>
                <div>
                  <div className="font-medium">Sarah Kim</div>
                  <div className="text-sm text-ink/60">
                    CISO, TechCorp Industries
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 mt-12">
            {[
              { value: '47', label: 'Tools Discovered' },
              { value: '3', label: 'Days to Full Visibility' },
              { value: '$200K', label: 'Potential Savings' },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="font-serif text-3xl md:text-4xl mb-1">
                  {stat.value}
                </div>
                <div className="label-mono text-ink/50">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

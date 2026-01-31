import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Shield, FileText, DollarSign } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const pillars = [
  {
    icon: Shield,
    title: 'Security',
    subtitle: 'Without the Spreadsheets',
    description:
      'Automatically assess security posture, data handling practices, and breach history for every tool. Get clear risk ratings without manual research.',
    features: ['SOC 2 compliance check', 'Data residency verification', 'Breach history analysis'],
  },
  {
    icon: FileText,
    title: 'Compliance',
    subtitle: 'Without the Back-and-Forth',
    description:
      'Know instantly if a tool meets your compliance requirements. GDPR, HIPAA, SOC 2—we track it all and flag issues before they become problems.',
    features: ['GDPR readiness', 'HIPAA assessment', 'Regional compliance'],
  },
  {
    icon: DollarSign,
    title: 'Finance',
    subtitle: 'Without the Surprises',
    description:
      'Track spend across all tools, identify duplicates, and forecast budget needs. No more finding out about subscriptions in expense reports.',
    features: ['Spend tracking', 'Duplicate detection', 'Budget forecasting'],
  },
]

export default function ThreePillars() {
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.pillars-title',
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

      gsap.fromTo(
        '.pillar-card',
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.15,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.pillars-grid',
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
      <div className="crosshair-deco absolute top-24 left-[5%]" />
      <div className="crosshair-deco absolute bottom-32 right-[10%]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="label-mono block mb-4">THE PILLARS</span>
          <h2 className="pillars-title headline-serif text-3xl sm:text-4xl lg:text-5xl opacity-0">
            Complete Visibility Across{' '}
            <span className="highlight-cyan">Three Dimensions</span>
          </h2>
        </div>

        {/* Pillars Grid */}
        <div className="pillars-grid grid md:grid-cols-3 gap-6 lg:gap-8">
          {pillars.map((pillar, index) => (
            <div
              key={pillar.title}
              className="pillar-card card-editorial opacity-0"
            >
              {/* Number */}
              <div className="number-badge mb-6 bg-cream">0{index + 1}</div>

              {/* Icon */}
              <div className="w-12 h-12 border border-ink flex items-center justify-center mb-4">
                <pillar.icon className="w-6 h-6" strokeWidth={1.5} />
              </div>

              {/* Title */}
              <h3 className="font-serif text-2xl mb-1">{pillar.title}</h3>
              <p className="text-cyan text-sm mb-4">{pillar.subtitle}</p>

              {/* Description */}
              <p className="text-ink/60 text-sm leading-relaxed mb-6">
                {pillar.description}
              </p>

              {/* Features */}
              <div className="space-y-2">
                {pillar.features.map((feature) => (
                  <div
                    key={feature}
                    className="flex items-center gap-2 text-sm text-ink/70"
                  >
                    <div className="w-1 h-1 bg-cyan" />
                    {feature}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

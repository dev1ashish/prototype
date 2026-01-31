import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Shield, Eye, FileCheck } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const features = [
  {
    icon: Eye,
    title: 'See Everything',
    description: 'Discover all SaaS and AI tools employees are using—authorized or not.',
  },
  {
    icon: Shield,
    title: 'Assess Risk Instantly',
    description: 'Get security, compliance, and financial risk scores for every tool.',
  },
  {
    icon: FileCheck,
    title: 'Take Action',
    description: 'Approve, review, or offboard tools with clear next steps.',
  },
]

export default function RiskAssessment() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const cardsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Title animation
      gsap.fromTo(
        '.risk-title',
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
          },
        }
      )

      // Cards stagger animation
      const cards = cardsRef.current?.querySelectorAll('.feature-card')
      if (cards) {
        gsap.fromTo(
          cards,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            stagger: 0.15,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: cardsRef.current,
              start: 'top 75%',
            },
          }
        )
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="section-container relative">
      {/* Crosshair Decorations */}
      <div className="crosshair-deco absolute top-20 right-[5%]" />
      <div className="crosshair-deco absolute bottom-20 left-[8%]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="label-mono block mb-4">THE SOLUTION</span>
          <h2 className="risk-title headline-serif text-3xl sm:text-4xl lg:text-5xl max-w-3xl mx-auto opacity-0">
            Automated Risk Assessment for{' '}
            <span className="highlight-cyan">Modern Workplaces</span>
          </h2>
        </div>

        {/* Feature Cards */}
        <div ref={cardsRef} className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="feature-card card-editorial relative opacity-0"
            >
              {/* Number Badge */}
              <div className="number-badge absolute -top-4 -left-4 bg-cream">
                0{index + 1}
              </div>

              <div className="pt-4">
                <feature.icon className="w-8 h-8 mb-4 text-ink" strokeWidth={1.5} />
                <h3 className="font-serif text-xl mb-3">{feature.title}</h3>
                <p className="text-ink/60 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Stats */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { value: '10K+', label: 'Tools Detected' },
            { value: '500+', label: 'Companies Protected' },
            { value: '99.9%', label: 'Uptime' },
            { value: '<24h', label: 'Setup Time' },
          ].map((stat) => (
            <div key={stat.label} className="corner-box text-center py-6">
              <div className="corner-box-bottom" />
              <div className="font-serif text-3xl md:text-4xl mb-2">{stat.value}</div>
              <div className="label-mono text-ink/50">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

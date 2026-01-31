import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Search, BarChart3, Zap } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const steps = [
  {
    number: '01',
    icon: Search,
    title: 'Discover',
    description:
      'Our AI scans your network, SSO logs, and expense data to identify every SaaS and AI tool in use—authorized or not.',
  },
  {
    number: '02',
    icon: BarChart3,
    title: 'Assess',
    description:
      'Each tool gets a comprehensive risk score based on security, compliance, financial, and operational factors.',
  },
  {
    number: '03',
    icon: Zap,
    title: 'Act',
    description:
      'Get clear recommendations and automated workflows to approve, review, or offboard tools with confidence.',
  },
]

export default function HowItWorks() {
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.hiw-title',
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
        '.hiw-step',
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.2,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.hiw-steps',
            start: 'top 75%',
          },
        }
      )

      // Connecting line animation
      gsap.fromTo(
        '.connecting-line',
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 1.5,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.hiw-steps',
            start: 'top 70%',
          },
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="how-it-works"
      ref={sectionRef}
      className="section-container relative"
    >
      {/* Crosshair Decorations */}
      <div className="crosshair-deco absolute top-20 right-[10%]" />
      <div className="crosshair-deco absolute bottom-32 left-[5%]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="label-mono block mb-4">THE PROCESS</span>
          <h2 className="hiw-title headline-serif text-3xl sm:text-4xl lg:text-5xl opacity-0">
            How <span className="highlight-cyan">RRR</span> Works
          </h2>
        </div>

        {/* Steps */}
        <div className="hiw-steps relative">
          {/* Connecting Line (Desktop) */}
          <div className="hidden lg:block absolute top-24 left-[16%] right-[16%] h-px bg-ink/20">
            <div className="connecting-line absolute inset-y-0 left-0 bg-cyan origin-left" />
          </div>

          <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
            {steps.map((step) => (
              <div
                key={step.number}
                className="hiw-step relative opacity-0"
              >
                {/* Step Card */}
                <div className="card-editorial text-center">
                  {/* Number */}
                  <div className="inline-flex items-center justify-center w-12 h-12 border border-ink mb-6 bg-cream">
                    <span className="font-mono text-lg font-medium">{step.number}</span>
                  </div>

                  {/* Icon */}
                  <div className="flex justify-center mb-4">
                    <step.icon className="w-8 h-8" strokeWidth={1.5} />
                  </div>

                  {/* Content */}
                  <h3 className="font-serif text-xl mb-3">{step.title}</h3>
                  <p className="text-ink/60 text-sm leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <button className="btn-editorial">View Full Documentation</button>
        </div>
      </div>
    </section>
  )
}

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Shield, Lock, FileCheck, Server, Globe, Eye } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const certifications = [
  { icon: Shield, label: 'SOC 2 Type II' },
  { icon: Lock, label: 'GDPR Compliant' },
  { icon: FileCheck, label: 'ISO 27001' },
  { icon: Server, label: 'HIPAA Ready' },
]

const securityFeatures = [
  {
    icon: Lock,
    title: 'End-to-End Encryption',
    description: 'All data encrypted in transit and at rest using AES-256.',
  },
  {
    icon: Eye,
    title: 'Zero Knowledge Architecture',
    description: "We can't access your data—only you can.",
  },
  {
    icon: Globe,
    title: 'Regional Data Residency',
    description: 'Choose where your data lives: US, EU, or custom regions.',
  },
  {
    icon: Server,
    title: '99.99% Uptime SLA',
    description: 'Enterprise-grade reliability with 24/7 monitoring.',
  },
]

export default function SecurityCompliance() {
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.sc-title',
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
        '.sc-cert',
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          stagger: 0.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.sc-certs',
            start: 'top 80%',
          },
        }
      )

      gsap.fromTo(
        '.sc-feature',
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          stagger: 0.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.sc-features',
            start: 'top 80%',
          },
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="section-container relative">
      {/* Crosshair Decorations */}
      <div className="crosshair-deco absolute top-24 left-[8%]" />
      <div className="crosshair-deco absolute bottom-32 right-[10%]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="label-mono block mb-4">SECURITY & COMPLIANCE</span>
          <h2 className="sc-title headline-serif text-3xl sm:text-4xl lg:text-5xl opacity-0">
            Enterprise-Grade{' '}
            <span className="highlight-cyan">Security</span> by Design
          </h2>
        </div>

        {/* Certifications */}
        <div className="sc-certs grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
          {certifications.map((cert) => (
            <div
              key={cert.label}
              className="sc-cert corner-box py-6 text-center opacity-0"
            >
              <div className="corner-box-bottom" />
              <cert.icon
                className="w-8 h-8 mx-auto mb-3 text-cyan"
                strokeWidth={1.5}
              />
              <div className="font-medium text-sm">{cert.label}</div>
            </div>
          ))}
        </div>

        {/* Security Features */}
        <div className="sc-features grid md:grid-cols-2 gap-6">
          {securityFeatures.map((feature) => (
            <div
              key={feature.title}
              className="sc-feature card-editorial opacity-0"
            >
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 border border-ink flex items-center justify-center flex-shrink-0">
                  <feature.icon className="w-5 h-5" strokeWidth={1.5} />
                </div>
                <div>
                  <h3 className="font-serif text-lg mb-2">{feature.title}</h3>
                  <p className="text-sm text-ink/60">{feature.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Trust Badge */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-3 px-6 py-3 border border-ink">
            <Shield className="w-5 h-5 text-cyan" strokeWidth={1.5} />
            <span className="text-sm">
              Trusted by <span className="font-medium">500+</span> enterprise
              customers worldwide
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}

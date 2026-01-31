import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Check, AlertCircle, X, FileText, Shield, DollarSign } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const reportFeatures = [
  { icon: FileText, label: 'Executive Summary' },
  { icon: Shield, label: 'Security Assessment' },
  { icon: DollarSign, label: 'Cost Analysis' },
]

export default function SampleReport() {
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.report-content',
        { opacity: 0, x: -30 },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
          },
        }
      )

      gsap.fromTo(
        '.report-visual',
        { opacity: 0, x: 30 },
        {
          opacity: 1,
          x: 0,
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
    <section
      id="report"
      ref={sectionRef}
      className="section-container relative"
    >
      {/* Crosshair Decorations */}
      <div className="crosshair-deco absolute top-20 right-[8%]" />
      <div className="crosshair-deco absolute bottom-32 left-[5%]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left Content */}
          <div className="report-content opacity-0">
            <span className="label-mono block mb-4">SAMPLE REPORT</span>

            <h2 className="headline-serif text-3xl sm:text-4xl lg:text-5xl mb-6">
              Clear Reports for{' '}
              <span className="highlight-cyan">Every Stakeholder</span>
            </h2>

            <p className="text-ink/70 leading-relaxed mb-8">
              Get automated reports tailored for executives, IT teams, and
              compliance officers. Everyone gets the insights they need, in the
              format they prefer.
            </p>

            {/* Report Features */}
            <div className="space-y-4 mb-8">
              {reportFeatures.map((feature) => (
                <div
                  key={feature.label}
                  className="flex items-center gap-4 p-4 border border-ink/20 hover:border-ink transition-colors"
                >
                  <feature.icon
                    className="w-5 h-5 text-cyan"
                    strokeWidth={1.5}
                  />
                  <span className="font-medium">{feature.label}</span>
                </div>
              ))}
            </div>

            <button className="btn-editorial">Download Sample Report</button>
          </div>

          {/* Right Content - Report Preview */}
          <div className="report-visual relative opacity-0">
            {/* Corner Brackets */}
            <div className="absolute -top-4 -left-4 w-8 h-8 border-l-2 border-t-2 border-ink" />
            <div className="absolute -top-4 -right-4 w-8 h-8 border-r-2 border-t-2 border-ink" />
            <div className="absolute -bottom-4 -left-4 w-8 h-8 border-l-2 border-b-2 border-ink" />
            <div className="absolute -bottom-4 -right-4 w-8 h-8 border-r-2 border-b-2 border-ink" />

            <div className="border border-ink p-6 bg-cream">
              {/* Report Header */}
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-ink/20">
                <div>
                  <div className="label-mono mb-1">RRR ASSESSMENT REPORT</div>
                  <div className="font-serif text-xl">ChatGPT Enterprise</div>
                </div>
                <div className="w-12 h-12 border border-ink flex items-center justify-center">
                  <span className="font-mono text-xs text-cyan">PDF</span>
                </div>
              </div>

              {/* Risk Score */}
              <div className="flex items-center gap-4 mb-6">
                <div className="text-sm text-ink/60">Overall Risk Score</div>
                <div className="flex-1 h-2 bg-ink/10">
                  <div className="w-3/4 h-full bg-cyan" />
                </div>
                <div className="font-mono text-lg">7.2/10</div>
              </div>

              {/* Assessment Grid */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                {[
                  { label: 'Security', score: 'High', status: 'check' },
                  { label: 'Compliance', score: 'Medium', status: 'alert' },
                  { label: 'Data Handling', score: 'High', status: 'check' },
                  { label: 'Financial', score: 'Low', status: 'x' },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="p-3 border border-ink/20"
                  >
                    <div className="text-xs text-ink/50 mb-1">{item.label}</div>
                    <div className="flex items-center justify-between">
                      <span className="font-medium">{item.score}</span>
                      {item.status === 'check' && (
                        <Check className="w-4 h-4 text-cyan" />
                      )}
                      {item.status === 'alert' && (
                        <AlertCircle className="w-4 h-4 text-ink/60" />
                      )}
                      {item.status === 'x' && (
                        <X className="w-4 h-4 text-ink/40" />
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Recommendation */}
              <div className="p-4 bg-cyan/10 border border-cyan/30">
                <div className="label-mono text-cyan mb-2">RECOMMENDATION</div>
                <p className="text-sm text-ink/70">
                  Approve with monitoring. Implement data loss prevention
                  policies and regular access reviews.
                </p>
              </div>
            </div>

            {/* Technical Label */}
            <div className="absolute -bottom-8 right-4 label-mono">
              FIG. 04 — SAMPLE OUTPUT
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

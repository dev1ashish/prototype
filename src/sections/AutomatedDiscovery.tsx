import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Check, Server, CreditCard, Users, Globe } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const sources = [
  { icon: Server, label: 'Network Traffic' },
  { icon: Users, label: 'SSO Logs' },
  { icon: CreditCard, label: 'Expense Data' },
  { icon: Globe, label: 'DNS Records' },
]

const features = [
  'Real-time detection of new tools',
  'AI-powered categorization',
  'Usage frequency analysis',
  'Cost tracking and allocation',
  'Risk scoring automation',
  'Integration with 100+ platforms',
]

export default function AutomatedDiscovery() {
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.ad-content',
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
        '.ad-visual',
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
    <section ref={sectionRef} className="section-container relative">
      {/* Crosshair Decorations */}
      <div className="crosshair-deco absolute top-32 right-[8%]" />
      <div className="crosshair-deco absolute bottom-20 left-[10%]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left Content */}
          <div className="ad-content opacity-0">
            <span className="label-mono block mb-4">AUTOMATED DISCOVERY</span>

            <h2 className="headline-serif text-3xl sm:text-4xl lg:text-5xl mb-6">
              See Every Tool,{' '}
              <span className="highlight-cyan">Automatically</span>
            </h2>

            <p className="text-ink/70 leading-relaxed mb-8">
              RRR connects to your existing systems and continuously monitors for
              new SaaS and AI tools. No manual surveys, no spreadsheets—just
              complete visibility.
            </p>

            {/* Data Sources */}
            <div className="mb-8">
              <span className="label-mono block mb-4">DATA SOURCES</span>
              <div className="grid grid-cols-2 gap-3">
                {sources.map((source) => (
                  <div
                    key={source.label}
                    className="flex items-center gap-3 p-3 border border-ink/20 hover:border-ink transition-colors"
                  >
                    <source.icon className="w-5 h-5 text-cyan" strokeWidth={1.5} />
                    <span className="text-sm">{source.label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Feature List */}
            <div className="space-y-3">
              {features.map((feature) => (
                <div key={feature} className="flex items-center gap-3">
                  <div className="w-5 h-5 border border-ink flex items-center justify-center flex-shrink-0">
                    <Check className="w-3 h-3" />
                  </div>
                  <span className="text-sm text-ink/70">{feature}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Content - Visual */}
          <div className="ad-visual relative opacity-0">
            {/* Corner Brackets */}
            <div className="absolute -top-4 -left-4 w-8 h-8 border-l-2 border-t-2 border-ink" />
            <div className="absolute -top-4 -right-4 w-8 h-8 border-r-2 border-t-2 border-ink" />
            <div className="absolute -bottom-4 -left-4 w-8 h-8 border-l-2 border-b-2 border-ink" />
            <div className="absolute -bottom-4 -right-4 w-8 h-8 border-r-2 border-b-2 border-ink" />

            <div className="border border-ink p-6 bg-cream">
              <div className="label-mono mb-4">LIVE DISCOVERY FEED</div>

              <div className="space-y-3">
                {[
                  { tool: 'Notion AI', user: 'sarah@company.com', time: '2m ago', type: 'AI' },
                  { tool: 'Figma', user: 'mike@company.com', time: '5m ago', type: 'SaaS' },
                  { tool: 'ChatGPT', user: 'alex@company.com', time: '12m ago', type: 'AI' },
                  { tool: 'Linear', user: 'jane@company.com', time: '18m ago', type: 'SaaS' },
                  { tool: 'Claude', user: 'tom@company.com', time: '24m ago', type: 'AI' },
                ].map((item, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between py-3 border-b border-ink/10 last:border-0"
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={`px-2 py-0.5 text-xs font-mono border ${
                          item.type === 'AI'
                            ? 'border-cyan bg-cyan/10'
                            : 'border-ink/40'
                        }`}
                      >
                        {item.type}
                      </span>
                      <span className="font-medium">{item.tool}</span>
                    </div>
                    <div className="text-right">
                      <div className="text-sm text-ink/70">{item.user}</div>
                      <div className="text-xs text-ink/40 font-mono">{item.time}</div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-4 pt-4 border-t border-ink/20 flex items-center justify-between">
                <span className="text-sm text-ink/60">Tools discovered today</span>
                <span className="font-serif text-2xl">23</span>
              </div>
            </div>

            {/* Technical Label */}
            <div className="absolute -bottom-8 left-4 label-mono">
              FIG. 03 — DISCOVERY ENGINE
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

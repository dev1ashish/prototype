import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { AlertTriangle, TrendingUp, Users } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const stats = [
  {
    icon: TrendingUp,
    value: '67%',
    label: 'of employees use unapproved AI tools',
  },
  {
    icon: AlertTriangle,
    value: '$4.5M',
    label: 'average cost of a data breach',
  },
  {
    icon: Users,
    value: '3x',
    label: 'faster shadow IT spread with AI',
  },
]

export default function ShadowAICrisis() {
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.crisis-content',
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
        '.crisis-stat',
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.15,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.crisis-stats',
            start: 'top 80%',
          },
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="crisis"
      ref={sectionRef}
      className="section-container relative"
    >
      {/* Crosshair Decorations */}
      <div className="crosshair-deco absolute top-32 left-[5%]" />
      <div className="crosshair-deco absolute bottom-32 right-[8%]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left Content */}
          <div className="crisis-content opacity-0">
            <span className="label-mono block mb-4 text-cyan">THE PROBLEM</span>

            <h2 className="headline-serif text-3xl sm:text-4xl lg:text-5xl mb-6">
              The <span className="highlight-cyan">Shadow AI</span> Crisis Is
              Here
            </h2>

            <div className="corner-box mb-8">
              <div className="corner-box-bottom" />
              <p className="text-ink/70 leading-relaxed mb-4">
                Employees are adopting AI tools faster than IT can track. ChatGPT,
                Claude, Midjourney, and hundreds of other AI applications are being
                used daily—often without security review, compliance checks, or
                budget approval.
              </p>
              <p className="text-ink/70 leading-relaxed">
                This isn't just shadow IT anymore. It's Shadow AI—and it's growing
                exponentially.
              </p>
            </div>

            <div className="crisis-stats space-y-4">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="crisis-stat flex items-center gap-4 p-4 border border-ink/20 hover:border-ink transition-colors opacity-0"
                >
                  <stat.icon className="w-6 h-6 text-cyan flex-shrink-0" strokeWidth={1.5} />
                  <div>
                    <div className="font-serif text-2xl">{stat.value}</div>
                    <div className="text-sm text-ink/60">{stat.label}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Content - Visual */}
          <div className="relative">
            {/* Corner Brackets */}
            <div className="absolute -top-4 -left-4 w-8 h-8 border-l-2 border-t-2 border-ink" />
            <div className="absolute -top-4 -right-4 w-8 h-8 border-r-2 border-t-2 border-ink" />
            <div className="absolute -bottom-4 -left-4 w-8 h-8 border-l-2 border-b-2 border-ink" />
            <div className="absolute -bottom-4 -right-4 w-8 h-8 border-r-2 border-b-2 border-ink" />

            <div className="border border-ink p-8 bg-cream">
              <div className="space-y-6">
                <div className="flex items-center justify-between border-b border-ink/20 pb-4">
                  <span className="label-mono">THREAT LEVEL</span>
                  <span className="px-3 py-1 bg-cyan/20 text-ink text-sm font-mono">
                    CRITICAL
                  </span>
                </div>

                <div className="space-y-4">
                  {[
                    { name: 'ChatGPT', count: '847 users', risk: 'High' },
                    { name: 'Claude', count: '423 users', risk: 'High' },
                    { name: 'Midjourney', count: '156 users', risk: 'Medium' },
                    { name: 'Unknown AI Tools', count: '312 users', risk: 'Critical' },
                  ].map((tool) => (
                    <div
                      key={tool.name}
                      className="flex items-center justify-between py-2"
                    >
                      <div>
                        <div className="font-medium">{tool.name}</div>
                        <div className="text-sm text-ink/50">{tool.count}</div>
                      </div>
                      <div
                        className={`px-2 py-1 text-xs font-mono border ${
                          tool.risk === 'Critical'
                            ? 'border-ink bg-ink text-cream'
                            : tool.risk === 'High'
                            ? 'border-ink'
                            : 'border-ink/40'
                        }`}
                      >
                        {tool.risk}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="pt-4 border-t border-ink/20">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-ink/60">Total Shadow AI Tools</span>
                    <span className="font-serif text-3xl">47</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Technical Label */}
            <div className="absolute -bottom-8 right-4 label-mono">
              FIG. 02 — THREAT ANALYSIS
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

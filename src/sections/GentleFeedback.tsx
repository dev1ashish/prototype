import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Users, Briefcase, Calculator, Scale } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const stakeholders = [
  {
    icon: Users,
    role: 'Employees',
    benefit: 'See if tools are safe before adopting them',
    concern: 'Wants to know if their tools are approved',
  },
  {
    icon: Briefcase,
    role: 'IT & Security',
    benefit: 'Gain early awareness of new tools',
    concern: 'Needs visibility without being a bottleneck',
  },
  {
    icon: Calculator,
    role: 'Finance',
    benefit: 'Plan budgets and prevent surprise costs',
    concern: 'Wants to control spend and avoid duplicates',
  },
  {
    icon: Scale,
    role: 'Legal & Compliance',
    benefit: 'Review compliance before issues arise',
    concern: 'Needs to ensure regulatory adherence',
  },
]

export default function GentleFeedback() {
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.gf-content',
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
        '.gf-card',
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          stagger: 0.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.gf-grid',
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
      <div className="crosshair-deco absolute top-32 right-[5%]" />
      <div className="crosshair-deco absolute bottom-20 left-[8%]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* Left Content */}
          <div className="gf-content opacity-0">
            <span className="label-mono block mb-4">COLLABORATIVE APPROACH</span>

            <h2 className="headline-serif text-3xl sm:text-4xl lg:text-5xl mb-6">
              Feedback That's{' '}
              <span className="highlight-cyan">Gentle</span>—Not a Gate
            </h2>

            <div className="corner-box">
              <div className="corner-box-bottom" />
              <p className="text-ink/70 leading-relaxed mb-4">
                RRR doesn't block employees—it educates them. When someone tries a
                new tool, they get helpful context about security, compliance, and
                alternatives.
              </p>
              <p className="text-ink/70 leading-relaxed">
                Everyone wins: employees stay productive, IT maintains visibility,
                and the organization stays secure.
              </p>
            </div>
          </div>

          {/* Right Content - Stakeholder Cards */}
          <div className="gf-grid grid grid-cols-2 gap-4">
            {stakeholders.map((stakeholder) => (
              <div
                key={stakeholder.role}
                className="gf-card card-editorial opacity-0"
              >
                <stakeholder.icon
                  className="w-6 h-6 mb-3 text-cyan"
                  strokeWidth={1.5}
                />
                <div className="font-serif text-lg mb-2">{stakeholder.role}</div>
                <p className="text-sm text-ink/60 mb-2">{stakeholder.benefit}</p>
                <p className="text-xs text-ink/40">{stakeholder.concern}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Search, Rocket, Image } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const steps = [
  {
    number: '01',
    title: 'Discover Creators',
    description: 'Browse verified creators by niche, location, and engagement rate. Filter by Beauty, Fashion, Lifestyle, and more.',
    icon: Search,
  },
  {
    number: '02',
    title: 'Launch Campaigns',
    description: 'Create briefs, set budgets, and invite creators. Our AI suggests the perfect match for your brand.',
    icon: Rocket,
  },
  {
    number: '03',
    title: 'Get Content',
    description: 'Receive high-quality UGC content, review drafts, and approve final deliverables — all in one place.',
    icon: Image,
  },
]

export default function HowItWorks() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const headingRef = useRef<HTMLDivElement>(null)
  const cardsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    const ctx = gsap.context(() => {
      gsap.from(headingRef.current, {
        opacity: 0,
        y: 30,
        duration: 0.8,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: headingRef.current,
          start: 'top 80%',
        },
      })

      const cards = cardsRef.current?.querySelectorAll('.step-card')
      if (cards) {
        gsap.from(cards, {
          opacity: 0,
          y: 40,
          duration: 0.8,
          stagger: 0.2,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: cardsRef.current,
            start: 'top 80%',
          },
        })
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="how-it-works"
      className="w-full py-[120px]"
      style={{ backgroundColor: '#f6f7fa' }}
    >
      <div className="ugc-container">
        <div ref={headingRef} className="text-center mb-16">
          <h2 className="ugc-h2 mb-4">Three steps to great content</h2>
          <p className="text-base font-light max-w-[520px] mx-auto" style={{ color: '#6b7fa3' }}>
            From discovery to delivery, our platform handles every step of your UGC campaign.
          </p>
        </div>

        <div ref={cardsRef} className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step) => {
            const Icon = step.icon
            return (
              <div
                key={step.number}
                className="step-card rounded-2xl p-10"
                style={{
                  backgroundColor: '#ffffff',
                  boxShadow: '0 1px 3px rgba(0,0,0,0.06)',
                }}
              >
                <span
                  className="ugc-label block mb-4"
                  style={{ color: '#4987ff' }}
                >
                  {step.number}
                </span>
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center mb-6"
                  style={{ backgroundColor: '#f0f2f8' }}
                >
                  <Icon size={22} style={{ color: '#4987ff' }} />
                </div>
                <h3 className="ugc-h3 mb-3">{step.title}</h3>
                <p className="text-base font-light leading-[1.7]" style={{ color: '#6b7fa3' }}>
                  {step.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

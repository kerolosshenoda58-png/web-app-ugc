import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Check } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const plans = [
  {
    name: 'Starter',
    price: '$0',
    period: '/month',
    description: 'For creators getting started',
    features: ['Create profile', 'Browse campaigns', 'Apply to 3 campaigns/month'],
    highlighted: false,
    cta: 'Join Waitlist',
  },
  {
    name: 'Pro',
    price: '$29',
    period: '/month',
    description: 'For serious creators',
    features: ['Everything in Starter', 'Unlimited applications', 'Priority matching', 'Analytics dashboard'],
    highlighted: true,
    badge: 'MOST POPULAR',
    cta: 'Join Waitlist',
  },
  {
    name: 'Business',
    price: 'Custom',
    period: '',
    description: 'For brands & agencies',
    features: ['Creator discovery', 'Campaign management', 'Team collaboration', 'Dedicated support'],
    highlighted: false,
    cta: 'Join Waitlist',
  },
]

export default function Pricing() {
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

      const cards = cardsRef.current?.querySelectorAll('.pricing-card')
      if (cards) {
        gsap.from(cards, {
          opacity: 0,
          y: 50,
          duration: 0.9,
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
      id="pricing"
      className="w-full py-[120px]"
      style={{ backgroundColor: '#f6f7fa' }}
    >
      <div className="ugc-container">
        <div ref={headingRef} className="text-center mb-12">
          <span className="ugc-label block mb-4">PRICING</span>
          <h2 className="ugc-h2 mb-4">Simple, transparent pricing</h2>
          <p className="text-base font-light max-w-[400px] mx-auto" style={{ color: '#6b7fa3' }}>
            Start free, upgrade when you are ready. No hidden fees.
          </p>
        </div>

        <div ref={cardsRef} className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-[1100px] mx-auto">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className="pricing-card relative rounded-3xl p-12 text-center"
              style={{
                backgroundColor: '#ffffff',
                ...(plan.highlighted
                  ? {
                      boxShadow: '0 8px 40px rgba(73, 135, 255, 0.15)',
                      border: '2px solid #4987ff',
                    }
                  : {
                      boxShadow: '0 1px 3px rgba(0,0,0,0.06)',
                    }),
              }}
            >
              {plan.badge && (
                <span
                  className="absolute -top-3 left-1/2 -translate-x-1/2 text-[10px] font-medium tracking-wider rounded-full px-3 py-1"
                  style={{ backgroundColor: '#4987ff', color: '#ffffff' }}
                >
                  {plan.badge}
                </span>
              )}

              <h3 className="text-xl font-medium mb-2" style={{ color: '#162d6c' }}>
                {plan.name}
              </h3>

              <div className="mb-2">
                <span className="text-5xl font-normal" style={{ color: '#162d6c' }}>
                  {plan.price}
                </span>
                {plan.period && (
                  <span className="text-base font-light" style={{ color: '#6b7fa3' }}>
                    {plan.period}
                  </span>
                )}
              </div>

              <p className="text-sm font-light mb-8" style={{ color: '#6b7fa3' }}>
                {plan.description}
              </p>

              <ul className="text-left mb-8 space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3 text-[15px]" style={{ color: '#6b7fa3', lineHeight: 2.2 }}>
                    <Check size={16} style={{ color: '#4987ff' }} />
                    {feature}
                  </li>
                ))}
              </ul>

              <button
                className="w-full rounded-full py-3 text-sm font-normal tracking-[0.02em] transition-all duration-200 hover:opacity-90"
                style={
                  plan.highlighted
                    ? { backgroundColor: '#4987ff', color: '#ffffff' }
                    : { border: '1px solid #162d6c', color: '#162d6c', background: 'transparent' }
                }
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              >
                {plan.cta}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

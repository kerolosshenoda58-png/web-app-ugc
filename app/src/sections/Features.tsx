import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Check } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const features = [
  {
    title: 'AI-Powered Matching',
    description: 'Our algorithm connects you with creators who align with your brand values and audience.',
  },
  {
    title: 'Campaign Management',
    description: 'End-to-end workflow from brief creation to content approval and payment.',
  },
  {
    title: 'Real-Time Analytics',
    description: 'Track engagement, reach, and ROI for every piece of content.',
  },
  {
    title: 'Secure Payments',
    description: 'Escrow-protected transactions with milestone-based releases.',
  },
]

export default function Features() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const leftRef = useRef<HTMLDivElement>(null)
  const rightRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    const ctx = gsap.context(() => {
      gsap.from(leftRef.current, {
        opacity: 0,
        x: -30,
        duration: 0.8,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
        },
      })

      gsap.from(rightRef.current, {
        opacity: 0,
        x: 30,
        duration: 0.8,
        delay: 0.2,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="features"
      className="w-full py-[120px]"
      style={{ backgroundColor: '#f6f7fa' }}
    >
      <div className="ugc-container">
        <div className="grid grid-cols-1 lg:grid-cols-[55%_45%] gap-12 items-center">
          <div ref={leftRef}>
            <span className="ugc-label block mb-4">PLATFORM FEATURES</span>
            <h2 className="ugc-h2 mb-4">Everything you need to scale UGC</h2>
            <p className="text-base font-light mb-10 max-w-[480px]" style={{ color: '#6b7fa3' }}>
              From AI-powered creator matching to campaign analytics, we have built the complete toolkit for brands and creators.
            </p>

            <div className="flex flex-col gap-6">
              {features.map((feature, i) => (
                <div key={i} className="flex items-start gap-4">
                  <div
                    className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                    style={{ backgroundColor: '#e8f0ff' }}
                  >
                    <Check size={16} style={{ color: '#4987ff' }} />
                  </div>
                  <div>
                    <h3 className="text-lg font-medium mb-1" style={{ color: '#162d6c' }}>
                      {feature.title}
                    </h3>
                    <p className="text-sm font-light leading-[1.6]" style={{ color: '#6b7fa3' }}>
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div ref={rightRef} className="flex justify-center lg:justify-end">
            <img
              src="/assets/dashboard-mockup.jpg"
              alt="UGCHub Dashboard"
              className="rounded-2xl w-full max-w-[540px]"
              style={{ boxShadow: '0 20px 60px rgba(0,0,0,0.12)' }}
            />
          </div>
        </div>
      </div>
    </section>
  )
}

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import EmailForm from '../components/EmailForm'

gsap.registerPlugin(ScrollTrigger)

export default function CTABanner() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    const ctx = gsap.context(() => {
      gsap.from(contentRef.current, {
        opacity: 0,
        y: 30,
        duration: 0.8,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="w-full py-[100px]"
      style={{ background: 'linear-gradient(135deg, #6e8efb, #a777e3)' }}
    >
      <div ref={contentRef} className="ugc-container text-center max-w-[700px] mx-auto">
        <h2 className="text-4xl md:text-5xl font-normal mb-4" style={{ color: '#ffffff' }}>
          Be the first to know
        </h2>
        <p className="text-base font-light mb-8" style={{ color: 'rgba(255,255,255,0.85)' }}>
          Join our waitlist and get early access when we launch. No spam, just updates.
        </p>
        <EmailForm
          variant="banner"
          placeholder="Your email address"
          buttonText="Notify Me"
        />
      </div>
    </section>
  )
}

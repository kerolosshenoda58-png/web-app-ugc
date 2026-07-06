import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function Partners() {
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    gsap.from(el, {
      opacity: 0,
      y: 10,
      duration: 0.5,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 90%',
      },
    })

    return () => {
      ScrollTrigger.getAll().forEach((t) => {
        if (t.trigger === el) t.kill()
      })
    }
  }, [])

  const partners = ['Sephora', 'Namshi', 'Huda Beauty', 'Noon', 'Careem', 'Fetchr']

  return (
    <div
      ref={sectionRef}
      className="w-full py-10"
      style={{
        backgroundColor: '#ffffff',
        borderTop: '1px solid rgba(0, 0, 0, 0.06)',
        borderBottom: '1px solid rgba(0, 0, 0, 0.06)',
      }}
    >
      <div className="ugc-container">
        <p className="ugc-label text-center mb-6" style={{ fontSize: '11px' }}>
          Trusted by leading brands
        </p>
        <div className="flex flex-wrap items-center justify-center md:justify-around gap-8 max-w-[1000px] mx-auto">
          {partners.map((name) => (
            <span
              key={name}
              className="text-lg font-medium tracking-wide"
              style={{
                color: '#6b7fa3',
                opacity: 0.5,
                filter: 'grayscale(100%)',
              }}
            >
              {name}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

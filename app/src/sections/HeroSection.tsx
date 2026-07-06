import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import EmailForm from '../components/EmailForm'

function BlobBackground() {
  const svgRef = useRef<SVGSVGElement>(null)
  const initialized = useRef(false)

  useEffect(() => {
    if (initialized.current) return
    initialized.current = true

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    const circles = svgRef.current?.querySelectorAll('circle')
    if (!circles) return

    circles.forEach((blob) => {
      gsap.to(blob, {
        x: 'random(-150, 150)',
        y: 'random(-120, 120)',
        duration: 'random(8, 14)',
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true,
        delay: 'random(0, 4)',
      })
    })
  }, [])

  return (
    <svg
      ref={svgRef}
      className="absolute inset-0 w-full h-full"
      style={{ zIndex: 0, overflow: 'visible' }}
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <filter id="goo" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur in="SourceGraphic" stdDeviation="10" result="blur" />
          <feColorMatrix
            in="blur"
            mode="matrix"
            values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 19 -9"
            result="goo"
          />
          <feComposite in="SourceGraphic" in2="goo" operator="atop" />
        </filter>
      </defs>
      <g filter="url(#goo)">
        <circle cx="30%" cy="30%" r="120" fill="#a777e3" opacity="0.55" style={{ filter: 'blur(8px)' }} />
        <circle cx="65%" cy="40%" r="110" fill="#4987ff" opacity="0.55" style={{ filter: 'blur(8px)' }} />
        <circle cx="45%" cy="60%" r="100" fill="#6e8efb" opacity="0.55" style={{ filter: 'blur(8px)' }} />
        <circle cx="75%" cy="70%" r="90" fill="#e8a0d9" opacity="0.55" style={{ filter: 'blur(8px)' }} />
        <circle cx="25%" cy="75%" r="95" fill="#5ce1e6" opacity="0.55" style={{ filter: 'blur(8px)' }} />
      </g>
    </svg>
  )
}

export default function HeroSection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const labelRef = useRef<HTMLDivElement>(null)
  const badgeRef = useRef<HTMLDivElement>(null)
  const line1Ref = useRef<HTMLDivElement>(null)
  const line2Ref = useRef<HTMLDivElement>(null)
  const bodyRef = useRef<HTMLParagraphElement>(null)
  const formRef = useRef<HTMLDivElement>(null)
  const avatarsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const tl = gsap.timeline({ defaults: { ease: 'power2.out' } })

    if (prefersReduced) {
      gsap.set([labelRef.current, badgeRef.current, line1Ref.current, line2Ref.current, bodyRef.current, formRef.current, avatarsRef.current], {
        opacity: 1,
        y: 0,
      })
      return
    }

    tl.from(labelRef.current, { opacity: 0, y: 20, duration: 0.6 })
      .from(badgeRef.current, { opacity: 0, y: 20, duration: 0.5 }, '-=0.3')
      .from(line1Ref.current, { opacity: 0, y: 30, duration: 0.8 }, '-=0.2')
      .from(line2Ref.current, { opacity: 0, y: 30, duration: 0.8 }, '-=0.65')
      .from(bodyRef.current, { opacity: 0, duration: 0.6 }, '-=0.4')
      .from(formRef.current, { opacity: 0, y: 15, duration: 0.5 }, '-=0.3')
      .from(avatarsRef.current, { opacity: 0, duration: 0.5 }, '-=0.2')

    const avatarImgs = avatarsRef.current?.querySelectorAll('.avatar-item')
    if (avatarImgs) {
      tl.from(avatarImgs, { opacity: 0, scale: 0.8, stagger: 0.1, duration: 0.4 }, '-=0.3')
    }
  }, [])

  const avatars = [
    '/assets/avatar-1.jpg',
    '/assets/avatar-2.jpg',
    '/assets/avatar-3.jpg',
    '/assets/avatar-4.jpg',
    '/assets/avatar-5.jpg',
  ]

  return (
    <section
      ref={sectionRef}
      className="relative w-full min-h-[100dvh] flex flex-col items-center justify-center overflow-hidden"
      style={{ backgroundColor: '#f6f7fa', paddingTop: '120px' }}
    >
      <BlobBackground />

      <div className="relative z-[2] flex flex-col items-center text-center max-w-[800px] mx-auto px-6">
        <div ref={labelRef} className="ugc-label mb-4">
          THE CREATOR MARKETPLACE
        </div>

        <div ref={badgeRef} className="mb-6">
          <span
            className="inline-flex items-center gap-2 text-xs font-medium tracking-wider uppercase rounded-full px-4 py-2"
            style={{
              backgroundColor: '#e8f0ff',
              color: '#4987ff',
              border: '1px solid rgba(73, 135, 255, 0.2)',
            }}
          >
            <span
              className="w-2 h-2 rounded-full animate-pulse"
              style={{ backgroundColor: '#4987ff' }}
            />
            Coming Soon — Join the Waitlist
          </span>
        </div>

        <div className="ugc-h1 mb-4">
          <div ref={line1Ref}>Find top</div>
          <div ref={line2Ref}>UGC creators</div>
        </div>

        <p
          ref={bodyRef}
          className="text-base font-light leading-[1.7] max-w-[560px] mb-8"
          style={{ color: '#6b7fa3' }}
        >
          Connect with verified content creators across the MENA region. Launch campaigns, manage collaborations, and scale your brand with authentic user-generated content.
        </p>

        <div ref={formRef} className="w-full max-w-[480px] mb-8">
          <EmailForm
            variant="hero"
            placeholder="Enter your email to get early access"
            buttonText="Join Waitlist"
          />
        </div>

        <div ref={avatarsRef} className="flex items-center gap-3">
          <div className="flex">
            {avatars.map((src, i) => (
              <div
                key={i}
                className="avatar-item w-10 h-10 rounded-full overflow-hidden border-2"
                style={{
                  marginLeft: i > 0 ? '-12px' : '0',
                  borderColor: '#f6f7fa',
                  zIndex: avatars.length - i,
                }}
              >
                <img src={src} alt="" className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
          <span className="text-sm font-light" style={{ color: '#6b7fa3' }}>
            Join <strong className="font-medium" style={{ color: '#162d6c' }}>10,000+</strong> creators and brands on the waitlist
          </span>
        </div>
      </div>
    </section>
  )
}

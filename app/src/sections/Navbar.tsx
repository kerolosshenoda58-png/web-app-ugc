import { useEffect, useRef, useState } from 'react'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const navRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollTo = (id: string) => {
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <nav
      ref={navRef}
      className="fixed top-0 left-0 right-0 h-[72px] z-50 flex items-center transition-all duration-300"
      style={{
        backgroundColor: scrolled ? 'rgba(246, 247, 250, 0.98)' : 'rgba(246, 247, 250, 0.9)',
        backdropFilter: 'blur(12px)',
        borderBottom: '1px solid rgba(0, 0, 0, 0.06)',
      }}
    >
      <div className="ugc-container flex items-center justify-between w-full">
        <div className="text-[18px] font-medium" style={{ color: '#162d6c' }}>
          UGCHub
        </div>

        <div className="hidden md:flex items-center gap-8">
          {[
            { label: 'Creators', id: 'creators' },
            { label: 'Brands', id: 'features' },
            { label: 'Pricing', id: 'pricing' },
            { label: 'Blog', id: 'community' },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => scrollTo(item.id)}
              className="text-sm font-light transition-colors duration-200 hover:text-[#4987ff]"
              style={{ color: '#162d6c' }}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <button
            className="hidden sm:inline text-sm font-light transition-colors duration-200 hover:text-[#4987ff]"
            style={{ color: '#162d6c' }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            Sign in
          </button>
          <button
            className="text-sm font-normal tracking-[0.02em] rounded-full px-6 py-2.5 transition-colors duration-200"
            style={{ backgroundColor: '#4987ff', color: '#ffffff' }}
            onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#3a78f0')}
            onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#4987ff')}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            Join Waitlist
          </button>
        </div>
      </div>
    </nav>
  )
}

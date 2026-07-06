import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Star, MapPin, Clock, ArrowRight } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const creators = [
  {
    name: 'Sarah Ahmed',
    role: 'UGC Creator & Video Producer',
    image: '/assets/creator-1.jpg',
    rating: '4.9',
    ratingCount: '47',
    location: 'UAE',
    responseTime: '< 2 hours',
    tags: ['Beauty', 'Fashion', 'Lifestyle'],
    skills: ['Video Production', 'Photography'],
    price: '$350',
    available: true,
  },
  {
    name: 'Omar Khalil',
    role: 'Content Creator & Photographer',
    image: '/assets/creator-2.jpg',
    rating: '4.8',
    ratingCount: '32',
    location: 'Saudi Arabia',
    responseTime: '< 4 hours',
    tags: ['Tech', 'Lifestyle'],
    skills: ['Photography', 'Content Strategy'],
    price: '$280',
    available: true,
  },
  {
    name: 'Priya Sharma',
    role: 'Beauty & Fashion Creator',
    image: '/assets/creator-3.jpg',
    rating: '4.9',
    ratingCount: '56',
    location: 'UAE',
    responseTime: '< 1 hour',
    tags: ['Beauty', 'Fashion'],
    skills: ['Video Production', 'Content Strategy'],
    price: '$400',
    available: true,
  },
  {
    name: 'Karim Fayed',
    role: 'Lifestyle & Travel Creator',
    image: '/assets/creator-4.jpg',
    rating: '4.7',
    ratingCount: '28',
    location: 'Egypt',
    responseTime: '< 6 hours',
    tags: ['Travel', 'Lifestyle', 'Food'],
    skills: ['Photography', 'Video Production'],
    price: '$250',
    available: true,
  },
]

export default function CreatorShowcase() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const headingRef = useRef<HTMLDivElement>(null)
  const scrollContainerRef = useRef<HTMLDivElement>(null)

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

      const cards = scrollContainerRef.current?.querySelectorAll('.creator-card')
      if (cards) {
        gsap.from(cards, {
          opacity: 0,
          y: 60,
          duration: 0.8,
          stagger: 0.15,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: scrollContainerRef.current,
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
      id="creators"
      className="w-full py-[120px]"
      style={{ backgroundColor: '#ffffff' }}
    >
      <div className="ugc-container">
        <div ref={headingRef} className="mb-12">
          <span className="ugc-label block mb-4">FEATURED CREATORS</span>
          <h2 className="ugc-h2 mb-4">Meet our top creators</h2>
          <p className="text-base font-light max-w-[480px]" style={{ color: '#6b7fa3' }}>
            Verified professionals creating authentic content for brands across MENA.
          </p>
        </div>

        <div
          ref={scrollContainerRef}
          className="flex gap-6 overflow-x-auto pb-4 no-scrollbar snap-x snap-mandatory"
        >
          {creators.map((creator, i) => (
            <div
              key={i}
              className="creator-card flex-shrink-0 w-[280px] rounded-[20px] p-6 snap-start"
              style={{ backgroundColor: '#f6f7fa' }}
            >
              <div className="flex items-start justify-between mb-4">
                <div
                  className="w-[72px] h-[72px] rounded-full overflow-hidden"
                  style={{ border: '3px solid #4987ff' }}
                >
                  <img src={creator.image} alt={creator.name} className="w-full h-full object-cover" />
                </div>
                {creator.available && (
                  <span
                    className="text-[11px] font-medium rounded-full px-3 py-1"
                    style={{ backgroundColor: '#e8f5e9', color: '#2e7d32' }}
                  >
                    Available
                  </span>
                )}
              </div>

              <h3 className="text-lg font-medium mb-1" style={{ color: '#162d6c' }}>
                {creator.name}
              </h3>
              <p className="text-sm font-light mb-4" style={{ color: '#6b7fa3' }}>
                {creator.role}
              </p>

              <div className="flex items-center gap-4 mb-4 text-[13px]" style={{ color: '#6b7fa3' }}>
                <span className="flex items-center gap-1">
                  <Star size={13} fill="#f5a623" color="#f5a623" />
                  {creator.rating} ({creator.ratingCount})
                </span>
                <span className="flex items-center gap-1">
                  <MapPin size={13} />
                  {creator.location}
                </span>
                <span className="flex items-center gap-1">
                  <Clock size={13} />
                  {creator.responseTime}
                </span>
              </div>

              <div className="flex flex-wrap gap-2 mb-4">
                {creator.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs rounded-full px-3 py-1"
                    style={{ backgroundColor: '#f0f2f8', color: '#162d6c' }}
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex items-center justify-between pt-4" style={{ borderTop: '1px solid rgba(0,0,0,0.06)' }}>
                <div className="flex flex-wrap gap-2">
                  {creator.skills.map((skill) => (
                    <span
                      key={skill}
                      className="text-[11px] rounded-full px-2 py-0.5"
                      style={{ backgroundColor: '#e8f0ff', color: '#4987ff' }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
                <span className="text-lg font-medium whitespace-nowrap ml-2" style={{ color: '#4987ff' }}>
                  {creator.price}<span className="text-sm font-light">/video</span>
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 text-center">
          <button
            className="inline-flex items-center gap-2 text-sm font-normal transition-all duration-200 hover:gap-3"
            style={{ color: '#4987ff' }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            Join to browse all creators
            <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </section>
  )
}

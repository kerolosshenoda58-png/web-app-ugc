import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const posts = [
  {
    avatar: '/assets/avatar-1.jpg',
    name: 'Sarah A.',
    role: 'Creator',
    time: '2h ago',
    text: 'Just wrapped up an amazing campaign with Glow Beauty! Creating authentic content that resonates with Arab audiences is what I live for.',
    hashtags: ['#UGCCreator', '#BeautyContent', '#MENA'],
  },
  {
    avatar: '/assets/avatar-2.jpg',
    name: 'Glow Beauty',
    role: 'Brand',
    time: '5h ago',
    text: 'Looking for lifestyle creators in Dubai for our summer collection launch. Budget: $500-800 per video. DM for details!',
    hashtags: ['#HiringCreators', '#Dubai'],
  },
  {
    avatar: '/assets/avatar-5.jpg',
    name: 'Lina M.',
    role: 'Creator',
    time: '8h ago',
    text: 'Hit 100K followers! Thank you to all the brands who trusted me with their stories. Here is to creating more authentic content together.',
    hashtags: ['#Milestone', '#CreatorLife'],
  },
]

export default function SocialFeedPreview() {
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

      const cards = cardsRef.current?.querySelectorAll('.post-card')
      if (cards) {
        gsap.from(cards, {
          opacity: 0,
          scale: 0.95,
          duration: 0.7,
          stagger: 0.15,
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
      id="community"
      className="w-full py-[120px]"
      style={{ backgroundColor: '#ffffff' }}
    >
      <div className="ugc-container">
        <div ref={headingRef} className="text-center mb-12">
          <span className="ugc-label block mb-4">COMMUNITY</span>
          <h2 className="ugc-h2 mb-4">Join the conversation</h2>
          <p className="text-base font-light max-w-[520px] mx-auto" style={{ color: '#6b7fa3' }}>
            Share updates, discover opportunities, and connect with fellow creators and brands in our community feed.
          </p>
        </div>

        <div ref={cardsRef} className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {posts.map((post, i) => (
            <div
              key={i}
              className="post-card rounded-2xl p-7"
              style={{
                backgroundColor: '#f6f7fa',
                border: '1px solid rgba(0,0,0,0.06)',
              }}
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full overflow-hidden">
                  <img src={post.avatar} alt={post.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium" style={{ color: '#162d6c' }}>
                    {post.name}
                  </span>
                  <span
                    className="text-[11px] rounded-full px-2.5 py-0.5"
                    style={{ backgroundColor: '#e8f0ff', color: '#4987ff' }}
                  >
                    {post.role}
                  </span>
                </div>
                <span className="text-xs ml-auto" style={{ color: '#6b7fa3' }}>
                  {post.time}
                </span>
              </div>

              <p className="text-base leading-[1.6] mb-4" style={{ color: '#162d6c' }}>
                {post.text}
              </p>

              <div className="flex flex-wrap gap-2">
                {post.hashtags.map((tag) => (
                  <span key={tag} className="text-sm" style={{ color: '#4987ff' }}>
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

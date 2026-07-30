import { useEffect, useRef, useState } from 'react'
import { Routes, Route, useNavigate, useLocation, Link } from 'react-router-dom'
import { SignedIn, SignedOut, useUser, useClerk } from '@clerk/clerk-react'
import './App.css'
import SignUp from './pages/SignUp'
import SignIn from './pages/SignIn'
import SsoCallback from './pages/SsoCallback'

const STORY_CARDS = [
  {
    id: 'daily-glow-serum',
    handle: '@lex.glow',
    name: 'Daily Glow Serum',
    price: '$48',
    video: 'https://assets.mixkit.co/videos/44541/44541-360.mp4',
    poster:
      'https://api.builder.io/api/v1/image/assets/TEMP/6500f36a0d7708579234c629ea9500d097a8dfe5?width=365',
  },
  {
    id: 'hydro-boost-cream',
    handle: '@mia_real',
    name: 'Hydro Boost Cream',
    price: '$62',
    video: 'https://assets.mixkit.co/videos/809/809-360.mp4',
    poster:
      'https://api.builder.io/api/v1/image/assets/TEMP/4f1bc4aa87feedac391addf4140f559116f593e7?width=365',
  },
  {
    id: 'vitamin-c-complex',
    handle: '@sarah_fits',
    name: 'Vitamin C Complex',
    price: '$39',
    featured: true,
    video: 'https://assets.mixkit.co/videos/805/805-360.mp4',
    poster:
      'https://api.builder.io/api/v1/image/assets/TEMP/ea554342ca51618da47c8915f921ec8e0ae829ea?width=456',
  },
  {
    id: 'night-repair-oil',
    handle: '@mike.wellness',
    name: 'Night Repair Oil',
    price: '$55',
    video: 'https://assets.mixkit.co/videos/50641/50641-360.mp4',
    poster:
      'https://api.builder.io/api/v1/image/assets/TEMP/81081b05b47bb9e04127fee6b1e6b83655ed48a4?width=365',
  },
  {
    id: 'peptide-eye-cream',
    handle: '@jen_glowing',
    name: 'Peptide Eye Cream',
    price: '$44',
    video: 'https://assets.mixkit.co/videos/49381/49381-360.mp4',
    poster:
      'https://api.builder.io/api/v1/image/assets/TEMP/2da765725a9eccd88560ffe02240d598a4c1bce7?width=365',
  },
]

const STATS = [
  { value: '4.9★', label: 'Avg. Ad Rating' },
  { value: '3.2×', label: 'Avg. CTR Lift' },
  { value: '1,000+', label: 'AI Actors' },
]

const AD_CARDS = [
  {
    id: 'daily-glow-serum',
    name: 'Daily Glow Serum',
    quote: '"My skin literally glows now."',
    video: 'https://assets.mixkit.co/videos/44541/44541-360.mp4',
    image:
      'https://api.builder.io/api/v1/image/assets/TEMP/88dd484ad04143ed5f451673d57578462f4984c7?width=376',
  },
  {
    id: 'hydro-boost-cream',
    name: 'Hydro Boost Cream',
    quote: '"Completely changed my routine."',
    video: 'https://assets.mixkit.co/videos/809/809-360.mp4',
    image:
      'https://api.builder.io/api/v1/image/assets/TEMP/27f166e6f1eaad2b6e5d9406f17f38dc0d7ce565?width=376',
  },
  {
    id: 'vitamin-c-complex',
    name: 'Vitamin C Complex',
    quote: '"Results in just two weeks — wow."',
    video: 'https://assets.mixkit.co/videos/805/805-360.mp4',
    image:
      'https://api.builder.io/api/v1/image/assets/TEMP/8d06ae4202789440b3f158d88c995358f8307f99?width=376',
  },
  {
    id: 'night-repair-oil',
    name: 'Night Repair Oil',
    quote: '"Best investment I\'ve ever made."',
    video: 'https://assets.mixkit.co/videos/50641/50641-360.mp4',
    image:
      'https://api.builder.io/api/v1/image/assets/TEMP/31223782d29917f3ca83acb793a17cb5077f7f52?width=376',
  },
  {
    id: 'peptide-eye-cream',
    name: 'Peptide Eye Cream',
    quote: '"I\'m completely obsessed. 10/10."',
    video: 'https://assets.mixkit.co/videos/49381/49381-360.mp4',
    image:
      'https://api.builder.io/api/v1/image/assets/TEMP/6b3b7fe52a172b4eda9c0eb4bca5f00b74deea38?width=376',
  },
  {
    id: 'radiance-night-mask',
    name: 'Radiance Night Mask',
    quote: '"Wakes my skin up like nothing else."',
    video: 'https://assets.mixkit.co/videos/52055/52055-360.mp4',
    image:
      'https://api.builder.io/api/v1/image/assets/TEMP/6d5ef1a6c59af17ce5b32fec10f6e55b7ac7dded?width=376',
  },
]

const CTA_POLAROIDS = [
  {
    id: 1,
    image:
      'https://api.builder.io/api/v1/image/assets/TEMP/8f774bc26901d8575ae6389305a19d04f9748a62?width=300',
    className: 'cta-polaroid--1',
  },
  {
    id: 2,
    image:
      'https://api.builder.io/api/v1/image/assets/TEMP/0656ecbc94adf593c51f37c638b7287a47b30e5f?width=260',
    className: 'cta-polaroid--2',
  },
  {
    id: 3,
    image:
      'https://api.builder.io/api/v1/image/assets/TEMP/9197598378a06000dd40d5b549a1dc11751c5850?width=300',
    className: 'cta-polaroid--3',
  },
  {
    id: 4,
    image:
      'https://api.builder.io/api/v1/image/assets/TEMP/3dd5deed01a115902093e26be64983344a73f711?width=340',
    className: 'cta-polaroid--4',
  },
  {
    id: 5,
    image:
      'https://api.builder.io/api/v1/image/assets/TEMP/62517704e51cb590cf6d2c2aed29e14c63157097?width=280',
    className: 'cta-polaroid--5',
  },
]

function MuteIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 13 13" fill="none" aria-hidden="true">
      <path
        d="M12.4584 4.87504L9.20837 8.12504M9.20837 4.87504L12.4584 8.12504M5.95837 2.70837L3.25004 4.87504H1.08337V8.12504H3.25004L5.95837 10.2917V2.70837Z"
        stroke="#F9F0E4"
        strokeWidth="1.08333"
      />
    </svg>
  )
}

function UnmuteIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 13 13" fill="none" aria-hidden="true">
      <path
        d="M5.95837 2.70837L3.25004 4.87504H1.08337V8.12504H3.25004L5.95837 10.2917V2.70837Z"
        stroke="#F9F0E4"
        strokeWidth="1.08333"
      />
      <path
        d="M8.66663 4.33337C9.35837 5.02087 9.35837 7.97921 8.66663 8.66671M10.4166 2.58337C11.9166 4.08337 11.9166 8.91671 10.4166 10.4167"
        stroke="#F9F0E4"
        strokeWidth="1.08333"
        strokeLinecap="round"
      />
    </svg>
  )
}

function ChevronIcon({ direction }) {
  const d = direction === 'left' ? 'M10 12L6 8L10 4' : 'M6 12L10 8L6 4'
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d={d} stroke="#F9F0E4" strokeWidth="1.33333" />
    </svg>
  )
}

const WORKFLOW_PREVIEW_ITEMS = [
  {
    type: 'video',
    src: 'https://assets.mixkit.co/videos/44541/44541-360.mp4',
  },
  {
    type: 'image',
    src: 'https://api.builder.io/api/v1/image/assets/TEMP/6886f5ec12ddcbf4b570040c862ce7ec8b89b685?width=223',
  },
  {
    type: 'video',
    src: 'https://assets.mixkit.co/videos/805/805-360.mp4',
  },
]

function WorkflowPreview() {
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % WORKFLOW_PREVIEW_ITEMS.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  const activeItem = WORKFLOW_PREVIEW_ITEMS[activeIndex]

  return (
    <>
      {activeItem.type === 'video' ? (
        <video
          key={activeItem.src}
          className="diagram-media"
          src={activeItem.src}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
        />
      ) : (
        <img
          key={activeItem.src}
          className="diagram-media"
          src={activeItem.src}
          alt=""
          loading="lazy"
        />
      )}
      {activeItem.type === 'video' ? (
        <span className="diagram-play">
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path
              d="M8.92994 4.22998C9.23502 4.63675 9.39994 5.13151 9.39994 5.63998C9.39994 6.14845 9.23502 6.6432 8.92994 7.04998M5.16994 2.34998L2.81994 4.22998H0.939941V7.04998H2.81994L5.16994 8.92998V2.34998Z"
              stroke="#F9F0E4"
              strokeWidth="0.94"
            />
          </svg>
        </span>
      ) : null}
    </>
  )
}

function Home() {
  const navigate = useNavigate()
  const carouselRef = useRef(null)
  const heroRef = useRef(null)
  const [isHeroVisible, setIsHeroVisible] = useState(false)
  const [isStoryExpanded, setIsStoryExpanded] = useState(false)
  const [hoveredCard, setHoveredCard] = useState(null)
  const adVideoRefs = useRef([])
  const [unmutedAds, setUnmutedAds] = useState(() => new Set())

  useEffect(() => {
    const heroSection = heroRef.current

    if (!heroSection || typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      setIsHeroVisible(true)
      return undefined
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsHeroVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.2 }
    )

    observer.observe(heroSection)

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!isHeroVisible || !heroRef.current) return
    const videos = heroRef.current.querySelectorAll('.story-card video')
    videos.forEach((video) => {
      video.muted = true
      video.playsInline = true
      const tryPlay = () => {
        const promise = video.play()
        if (promise && promise.catch) promise.catch(() => {})
      }
      if (video.readyState >= 2) {
        tryPlay()
      } else {
        video.addEventListener('loadeddata', tryPlay, { once: true })
      }
    })
  }, [isHeroVisible])

  useEffect(() => {
    if (!isStoryExpanded || !heroRef.current) return
    const videos = heroRef.current.querySelectorAll('.story-card video')
    videos.forEach((video) => {
      video.muted = true
      const promise = video.play()
      if (promise && promise.catch) promise.catch(() => {})
    })
  }, [isStoryExpanded])

  useEffect(() => {
    adVideoRefs.current.forEach((video) => {
      if (!video) return
      const promise = video.play()
      if (promise && promise.catch) promise.catch(() => {})
    })
  }, [])

  const toggleAdMute = (index) => {
    setUnmutedAds((prev) => {
      const next = new Set(prev)
      if (next.has(index)) {
        next.delete(index)
      } else {
        next.add(index)
      }
      const video = adVideoRefs.current[index]
      if (video) video.muted = next.has(index) ? false : true
      return next
    })
  }

  const scrollCarousel = (direction) => {
    const track = carouselRef.current
    if (!track) return
    const card = track.querySelector('.ad-card')
    const step = card ? card.offsetWidth + 18 : 300
    track.scrollBy({ left: direction * step, behavior: 'smooth' })
  }

  const getCardTransform = (index) => {
    const baseTransforms = {
      0: isStoryExpanded ? 'rotate(-6deg) translateX(-260px) translateY(-10px)' : 'translateY(0)',
      1: isStoryExpanded ? 'rotate(-3deg) translateX(-140px) translateY(-4px)' : 'translateY(0)',
      2: isStoryExpanded ? 'translateY(0)' : 'translateY(0)',
      3: isStoryExpanded ? 'rotate(3deg) translateX(140px) translateY(-4px)' : 'translateY(0)',
      4: isStoryExpanded ? 'rotate(6deg) translateX(260px) translateY(-10px)' : 'translateY(0)',
    }

    if (!isHeroVisible) {
      return 'translateY(80px) scale(0.96)'
    }

    const hoverLift = hoveredCard === index && isStoryExpanded ? 'translateY(-10px) scale(1.05)' : ''
    return `${baseTransforms[index]}${hoverLift ? ` ${hoverLift}` : ''}`
  }

  const getTransition = (delay = '0ms') => {
    if (!isHeroVisible) {
      return `transform 900ms cubic-bezier(0.16, 1, 0.3, 1) ${delay}, opacity 900ms cubic-bezier(0.16, 1, 0.3, 1) 0ms, box-shadow 240ms ease 0ms`
    }

    return isStoryExpanded
      ? `transform 550ms cubic-bezier(0.34, 1.56, 0.64, 1) ${delay}, opacity 900ms cubic-bezier(0.16, 1, 0.3, 1) 0ms, box-shadow 240ms ease 0ms, filter 240ms ease 0ms`
      : `transform 900ms cubic-bezier(0.16, 1, 0.3, 1) ${delay}, opacity 900ms cubic-bezier(0.16, 1, 0.3, 1) 0ms, box-shadow 240ms ease 0ms, filter 240ms ease 0ms`
  }

  return (
    <main className="landing">
      <section className="hero" aria-label="Real People. Real Results." ref={heroRef}>
        <p className="eyebrow">Verified Community Reviews</p>
        <h1 className="hero-title">
          Real People.
          <br />
          Real Results.
        </h1>
        <p className="hero-sub">
          Hover (or tab into) the card below — it fans into 5 stories, two peeling left, two
          peeling right.
        </p>

        <div
          className={`story-stack ${isHeroVisible ? 'is-visible' : ''} ${isStoryExpanded ? 'is-expanded' : ''}`}
          tabIndex={0}
          role="group"
          aria-label="Customer story cards"
          aria-expanded={isStoryExpanded}
          onMouseEnter={() => setIsStoryExpanded(true)}
          onFocus={() => setIsStoryExpanded(true)}
        >
          {STORY_CARDS.map((story, index) => (
            <div
              key={story.id}
              className={`story-card story-card--${index}${
                story.featured ? ' story-card--featured' : ''
              }`}
              style={{
                opacity: isHeroVisible ? 1 : 0,
                transform: getCardTransform(index),
                transition: getTransition(
                  isHeroVisible && isStoryExpanded && (index === 0 || index === 4) ? '90ms' : '0ms'
                ),
                boxShadow:
                  hoveredCard === index && isStoryExpanded
                    ? '0 24px 60px 0 rgba(22, 20, 18, 0.28)'
                    : '0 10px 40px 0 rgba(22, 20, 18, 0.18)',
              }}
              onMouseEnter={() => setHoveredCard(index)}
              onMouseLeave={() => setHoveredCard(null)}
            >
              <video
                src={story.video}
                poster={story.poster}
                autoPlay
                loop
                muted
                playsInline
                preload="auto"
              />
              <div className="story-card-gradient" />
              <span className="story-handle">{story.handle}</span>
              <div className="story-info">
                <p className="story-name">{story.name}</p>
                <p className="story-price">{story.price}</p>
              </div>
            </div>
          ))}
        </div>

        <p className="hint">Hover or focus the card ↑</p>
        <p className="scroll-cue">
          Scroll to see it in ad form
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
            <path
              d="M6.99996 2.91666V11.0833M11.0833 6.99999L6.99996 11.0833L2.91663 6.99999"
              stroke="#161412"
              strokeOpacity="0.4"
              strokeWidth="1.16667"
            />
          </svg>
        </p>
      </section>

      <section className="workflow" aria-label="Create Workflow">
        <div className="workflow-card">
          <div className="workflow-content">
            <p className="eyebrow eyebrow--dark">New in Arcads,</p>
            <h2 className="workflow-title">
              Create
              <br />
              <em>Workflow.</em>
            </h2>
            <p className="workflow-desc">
              Bring all your tools and ad workflows into one infinite canvas to create, test and
              scale ads faster as a team.
            </p>
            <button type="button" className="workflow-btn" onClick={() => navigate('/signup')}>
              <svg width="15" height="15" viewBox="0 0 15 15" fill="none" aria-hidden="true">
                <path d="M7.5 1.25V13.75M1.25 7.5H13.75" stroke="#111111" strokeWidth="1.25" />
              </svg>
              Create your workflow
            </button>
          </div>

          <div className="workflow-diagram">
            <div className="wf-grid" aria-hidden="true" />
            <div className="workflow-diagram-canvas">
              <svg className="wf-svg" viewBox="0 0 1000 420" preserveAspectRatio="none" fill="none">
                <path className="wf-conn wf-conn-1" d="M195,150 C260,150 260,230 295,230" pathLength="1" />
                <path className="wf-conn wf-conn-2" d="M365,230 C440,230 440,320 532,320" pathLength="1" />
                <path className="wf-conn wf-conn-3" d="M628,320 C720,320 720,150 805,150" pathLength="1" />
                <circle className="wf-dot wf-dot-1" r="5" />
                <circle className="wf-dot wf-dot-2" r="5" />
                <circle className="wf-dot wf-dot-3" r="5" />
              </svg>

              <div className="diagram-node diagram-node--source wf-node-1" style={{ left: '13%', top: '35.7%' }}>
                <WorkflowPreview />
              </div>

              <div
                className="diagram-node diagram-node--assistant wf-node-2"
                style={{ left: '33%', top: '54.8%' }}
              >
                <svg width="25" height="25" viewBox="0 0 25 25" fill="none" aria-hidden="true">
                  <path
                    d="M12.2199 2.03668L14.0529 8.35035L20.3666 10.1833L14.0529 12.0163L12.2199 18.33L10.3869 12.0163L4.07324 10.1833L10.3869 8.35035L12.2199 2.03668Z"
                    fill="#F59E0B"
                  />
                </svg>
                <span className="diagram-node-label">Assistant</span>
              </div>

              <div className="diagram-node diagram-node--render wf-node-3" style={{ left: '58%', top: '76.2%' }}>
                <img
                  src="https://api.builder.io/api/v1/image/assets/TEMP/6886f5ec12ddcbf4b570040c862ce7ec8b89b685?width=223"
                  alt=""
                  loading="lazy"
                />
              </div>

              <div className="diagram-node diagram-node--output wf-node-4" style={{ left: '86%', top: '35.7%' }}>
                <img
                  src="https://api.builder.io/api/v1/image/assets/TEMP/a8901950e94b39ec40a39aa3668bb000f255a952?width=268"
                  alt=""
                  loading="lazy"
                />
                <span className="diagram-play diagram-play--output" />
              </div>
            </div>
          </div>
        </div>

        <dl className="stats">
          {STATS.map((stat) => (
            <div className="stat" key={stat.label}>
              <dt className="stat-value">{stat.value}</dt>
              <dd className="stat-label">{stat.label}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="ad-carousel" aria-label="Ready-to-Run Ad Cards">
        <p className="eyebrow">Ads That Feel Real</p>
        <h2 className="section-title">
          Ready-to-Run <em>Ad Cards.</em>
        </h2>
        <p className="section-desc">
          The same clips your AI actors generate, dropped straight into a scrolling ad rail —
          pause it, scrub it, or just let it run.
        </p>

        <div className="carousel">
          <button
            type="button"
            className="carousel-arrow carousel-arrow--prev"
            onClick={() => scrollCarousel(-1)}
            aria-label="Previous ad"
          >
            <ChevronIcon direction="left" />
          </button>

          <ul className="carousel-track" ref={carouselRef}>
            {AD_CARDS.map((ad, index) => (
              <li className="ad-card" key={ad.id}>
                <video
                  ref={(el) => {
                    adVideoRefs.current[index] = el
                  }}
                  src={ad.video}
                  poster={ad.image}
                  autoPlay
                  loop
                  muted={!unmutedAds.has(index)}
                  playsInline
                  preload="metadata"
                />
                <div className="ad-card-gradient" />
                <button
                  type="button"
                  className="ad-card-mute"
                  aria-label={`${unmutedAds.has(index) ? 'Mute' : 'Unmute'} ${ad.name} video`}
                  onClick={() => toggleAdMute(index)}
                >
                  {unmutedAds.has(index) ? <UnmuteIcon /> : <MuteIcon />}
                </button>
                <div className="ad-card-info">
                  <p className="ad-card-name">{ad.name}</p>
                  <p className="ad-card-quote">{ad.quote}</p>
                  <button type="button" className="shop-btn">
                    Shop Now →
                  </button>
                </div>
                <span className="visually-hidden">
                  Ad {index + 1} of {AD_CARDS.length}
                </span>
              </li>
            ))}
          </ul>

          <button
            type="button"
            className="carousel-arrow carousel-arrow--next"
            onClick={() => scrollCarousel(1)}
            aria-label="Next ad"
          >
            <ChevronIcon direction="right" />
          </button>
        </div>

        <p className="hint">← → to browse · hover to pause</p>
      </section>

      <section className="cta" aria-label="Ready to dominate your category?">
        <div className="cta-card">
          {CTA_POLAROIDS.map((polaroid) => (
            <img
              key={polaroid.id}
              className={`cta-polaroid ${polaroid.className}`}
              src={polaroid.image}
              alt=""
              loading="lazy"
            />
          ))}

          <div className="cta-content">
            <p className="eyebrow eyebrow--dark">The Best AI UGC Library</p>
            <h2 className="cta-title">
              Ready to dominate <em>your category?</em>
            </h2>
            <p className="cta-desc">
              1,000+ AI actors, ready to hold your product, wear your merch, and talk about your
              brand — no shoot required.
            </p>
            <button type="button" className="cta-btn">
              Create Your AI Ad ✨
            </button>
          </div>
        </div>
      </section>
    </main>
  )
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/signup" element={<SignUp />} />
      <Route path="/signin" element={<SignIn />} />
      <Route path="/sso-callback" element={<SsoCallback />} />
    </Routes>
  )
}

export default App
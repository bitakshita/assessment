'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const STATS = [
  { value: '58%', label: 'Increase in pick-up point use' },
  { value: '23%', label: 'Decrease in customer calls' },
  { value: '27%', label: 'Boost in delivery efficiency' },
  { value: '40%', label: 'Reduction in wait times' },
]

const HEADLINE = 'WELCOME ITZFIZZ'.split('')

export default function Hero() {
  const sectionRef = useRef(null)
  const carRef     = useRef(null)
  const lettersRef = useRef([])
  const statsRef   = useRef([])
  const overlayRef = useRef(null)
  const taglineRef = useRef(null)
  const linesRef   = useRef([])
  const badgeRef   = useRef(null)

  useEffect(() => {
    const isMobile = window.innerWidth < 768
    const isTablet = window.innerWidth >= 768 && window.innerWidth < 1024

    const carEndX  = isMobile ? '55vw' : isTablet ? '60vw' : '65vw'
    const carScale = isMobile ? 0.82   : isTablet ? 0.75   : 0.68

    const ctx = gsap.context(() => {

      // Car starts off-screen left, ready for scroll-driven travel
      gsap.set(carRef.current, { x: '-55vw', opacity: 1 })

      // ── ENTRY: UI elements fade in on load ──────────────
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

      tl.from(linesRef.current, {
        scaleX: 0, opacity: 0, duration: 0.9, stagger: 0.06,
        transformOrigin: 'left center',
      }, 0)
      tl.from(taglineRef.current, { y: 20, opacity: 0, duration: 0.7 }, 0.3)
      tl.from(badgeRef.current, { scale: 0.5, opacity: 0, duration: 0.6, ease: 'back.out(2)' }, 0.4)
      tl.from(statsRef.current, { y: 30, opacity: 0, duration: 0.5, stagger: 0.08 }, 0.5)

      // ── SCROLL: car drives straight left → right ─────────
      gsap.to(carRef.current, {
        x: carEndX,
        scale: carScale,
        rotate: 0,          // perfectly horizontal — no tilt
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1.2,
        },
      })

      // ── SCROLL: letters reveal one-by-one as car moves ──
      // Each letter gets its own scroll window staggered evenly
      // across the first 65% of the scroll canvas
      HEADLINE.forEach((char, i) => {
        if (char === ' ') return
        const t0 = 3  + (i / (HEADLINE.length - 1)) * 50  // start %
        const t1 = t0 + 12                                  // end % (12% window per letter)

        gsap.fromTo(
          lettersRef.current[i],
          { opacity: 0, y: 50, filter: 'blur(10px)' },
          {
            opacity: 1, y: 0, filter: 'blur(0px)',
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: `${t0}% top`,
              end:   `${t1}% top`,
              scrub: 0.8,
            },
          }
        )
      })

      // ── SCROLL: overlay fades in ─────────────────────────
      gsap.to(overlayRef.current, {
        opacity: 1, ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top', end: '65% top', scrub: true,
        },
      })

      // ── SCROLL: stats exit ───────────────────────────────
      gsap.set(statsRef.current, { y: 0, opacity: 1 })
      gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: '25% top', end: '60% top', scrub: true,
        },
      }).to(statsRef.current, { y: 60, opacity: 0, ease: 'none' })

      // ── SCROLL: tagline exits ────────────────────────────
      gsap.to(taglineRef.current, {
        opacity: 0, y: -30, ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: '10% top', end: '40% top', scrub: true,
        },
      })

      // ── SCROLL: badge fades ──────────────────────────────
      gsap.to(badgeRef.current, {
        opacity: 0, scale: 0.8, ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: '10% top', end: '35% top', scrub: true,
        },
      })

      // ── SCROLL: speed lines exit ─────────────────────────
      gsap.to(linesRef.current, {
        x: 80, opacity: 0, ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: '20% top', end: '50% top', scrub: true,
        },
      })

    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const speedLines = Array.from({ length: 9 })

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Barlow+Condensed:ital,wght@0,300;0,700;0,900;1,700&family=Syne:wght@400;700;800&display=swap');

        :root {
          --orange: #ff4500;
          --orange-dim: rgba(255,69,0,0.6);
          --cream: #f5ede0;
          --ink: #0c0b09;
          --muted: rgba(245,237,224,0.28);
        }

        @keyframes pulse-dot {
          0%, 100% { opacity: 1; transform: scale(1); }
          50%       { opacity: 0.35; transform: scale(0.65); }
        }
        @keyframes spin-badge {
          from { transform: rotate(0deg); }
          to   { transform: rotate(360deg); }
        }
        @keyframes flicker {
          0%,100% { opacity: 1; }
          92%     { opacity: 1; }
          93%     { opacity: 0.85; }
          95%     { opacity: 1; }
          97%     { opacity: 0.9; }
        }

        .hint-dot { animation: pulse-dot 1.6s ease-in-out infinite; }

        .hl {
          font-family: 'Barlow Condensed', sans-serif;
          font-weight: 900;
          font-style: italic;
          font-size: clamp(3rem, 9.5vw, 9.5rem);
          line-height: 0.92;
          letter-spacing: -0.01em;
          color: var(--cream);
          display: inline-block;
          will-change: transform, opacity, filter;
          animation: flicker 8s ease-in-out infinite;
          opacity: 0; /* hidden until scroll reveals */
        }
        .hl.accent { color: var(--orange); }

        .stat-val {
          font-family: 'Barlow Condensed', sans-serif;
          font-weight: 900;
          font-style: italic;
          font-size: clamp(2rem, 4.5vw, 3.8rem);
          line-height: 1;
          color: var(--cream);
        }

        .nav-link {
          font-family: 'Syne', sans-serif;
          font-size: 0.6rem;
          font-weight: 700;
          letter-spacing: 0.25em;
          color: var(--muted);
          text-decoration: none;
          text-transform: uppercase;
          transition: color 0.25s;
          position: relative;
        }
        .nav-link::after {
          content: '';
          position: absolute;
          bottom: -3px; left: 0;
          width: 0; height: 1px;
          background: var(--orange);
          transition: width 0.25s;
        }
        .nav-link:hover { color: var(--cream); }
        .nav-link:hover::after { width: 100%; }

        .car-img {
          width: 100%; height: auto; display: block;
          transform: scaleX(-1);
          filter:
            drop-shadow(0 0 60px rgba(255,69,0,0.5))
            drop-shadow(0 30px 40px rgba(0,0,0,0.8))
            brightness(0.88) contrast(1.15) saturate(1.1);
        }

        .speed-line {
          height: 1px;
          background: linear-gradient(90deg, transparent 0%, rgba(255,69,0,0.55) 40%, rgba(255,69,0,0.08) 100%);
          will-change: transform;
          transform-origin: left center;
        }

        .stat-card {
          display: flex; flex-direction: column;
          padding: clamp(0.9rem, 1.8vw, 1.4rem) clamp(1rem, 2vw, 1.6rem);
          border: 1px solid rgba(255,255,255,0.06);
          border-top: 1px solid rgba(255,69,0,0.35);
          background: rgba(255,255,255,0.025);
          backdrop-filter: blur(6px);
          transition: background 0.3s, border-color 0.3s;
          position: relative; overflow: hidden;
          will-change: transform, opacity;
        }
        .stat-card::before {
          content: '';
          position: absolute; top: 0; left: 0;
          width: 100%; height: 100%;
          background: linear-gradient(135deg, rgba(255,69,0,0.05) 0%, transparent 60%);
          opacity: 0; transition: opacity 0.3s;
        }
        .stat-card:hover { background: rgba(255,255,255,0.05); border-top-color: var(--orange); }
        .stat-card:hover::before { opacity: 1; }

        .grain {
          position: absolute; inset: 0; opacity: 0.04;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
          background-size: 200px 200px;
          pointer-events: none; z-index: 1; mix-blend-mode: overlay;
        }

        .badge-ring { animation: spin-badge 18s linear infinite; }

        #stats-grid { grid-template-columns: repeat(4, 1fr) !important; }

        @media (max-width: 700px) {
          .nav-link { display: none; }
          #stats-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
      `}</style>

      <div ref={sectionRef} style={{ height: '300vh' }}>
        <div style={{
          position: 'sticky', top: 0, height: '100vh',
          backgroundColor: '#0c0b09',
          background: 'radial-gradient(ellipse 120% 80% at 60% 55%, #1a0d00 0%, #0c0b09 55%, #060605 100%)',
          display: 'flex', flexDirection: 'column',
          overflow: 'hidden',
          fontFamily: "'Syne', sans-serif",
        }}>

          <div className="grain" />

          <div ref={overlayRef} style={{
            position: 'absolute', inset: 0,
            background: 'linear-gradient(to bottom, rgba(6,5,4,0.6) 0%, transparent 30%, rgba(6,5,4,0.9) 100%)',
            opacity: 0, pointerEvents: 'none', zIndex: 10,
          }} />

          <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px)', backgroundSize: '100% 80px', pointerEvents: 'none', zIndex: 0 }} />

          <div style={{ position: 'absolute', top: 0, left: 'clamp(1rem, 4vw, 2.5rem)', width: '1px', height: '100%', background: 'linear-gradient(to bottom, transparent, rgba(255,69,0,0.3) 30%, rgba(255,69,0,0.15) 70%, transparent)', pointerEvents: 'none', zIndex: 2 }} />

          <div style={{ position: 'absolute', top: '42%', left: '42%', transform: 'translate(-50%,-50%)', width: 'min(900px, 95vw)', height: 'min(500px, 55vw)', background: 'radial-gradient(ellipse, rgba(255,69,0,0.13) 0%, rgba(255,120,0,0.05) 40%, transparent 70%)', pointerEvents: 'none', zIndex: 0 }} />

          <div style={{ position: 'absolute', top: '58%', left: '38%', transform: 'translate(-50%,-50%)', width: 'clamp(200px, 35vw, 450px)', height: 'clamp(40px, 8vw, 90px)', background: 'radial-gradient(ellipse, rgba(255,69,0,0.22) 0%, transparent 70%)', pointerEvents: 'none', zIndex: 4, filter: 'blur(12px)' }} />

          <div style={{ position: 'absolute', top: '50%', left: 0, transform: 'translateY(-50%)', width: '55%', zIndex: 3, display: 'flex', flexDirection: 'column', gap: 'clamp(10px, 2.5vw, 22px)', paddingLeft: 'clamp(2rem, 5vw, 4rem)', pointerEvents: 'none' }}>
            {speedLines.map((_, i) => (
              <div key={i} ref={(el) => (linesRef.current[i] = el)} className="speed-line" style={{ width: `${85 - i * 7}%`, opacity: 0.6 - i * 0.05 }} />
            ))}
          </div>

          <nav style={{ position: 'relative', zIndex: 20, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: 'clamp(1.2rem, 3vw, 2rem) clamp(1.5rem, 5vw, 3rem) 0' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
              <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--orange)', boxShadow: '0 0 12px var(--orange)' }} />
              <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 900, fontStyle: 'italic', fontSize: 'clamp(1rem, 2.2vw, 1.25rem)', letterSpacing: '0.2em', color: 'var(--cream)' }}>ITZFIZZ</span>
            </div>
            <div style={{ display: 'flex', gap: 'clamp(1.2rem, 3.5vw, 2.5rem)', alignItems: 'center' }}>
              {['Fleet', 'Routes', 'Analytics', 'Contact'].map((item) => (
                <a key={item} href="#" className="nav-link">{item}</a>
              ))}
              <button style={{ fontFamily: "'Syne', sans-serif", fontSize: '0.58rem', fontWeight: 700, letterSpacing: '0.2em', color: '#0c0b09', background: 'var(--orange)', border: 'none', cursor: 'pointer', padding: '0.5rem 1.1rem', textTransform: 'uppercase', transition: 'background 0.2s, box-shadow 0.2s' }}
                onMouseEnter={e => { e.currentTarget.style.background = '#ff6a35'; e.currentTarget.style.boxShadow = '0 0 20px rgba(255,69,0,0.5)' }}
                onMouseLeave={e => { e.currentTarget.style.background = 'var(--orange)'; e.currentTarget.style.boxShadow = 'none' }}>
                Get Demo
              </button>
            </div>
          </nav>

          {/* HEADLINE — each letter hidden, revealed by scroll */}
          <div style={{ position: 'relative', zIndex: 4, display: 'flex', flexWrap: 'wrap', justifyContent: 'center', alignItems: 'flex-end', gap: 'clamp(0.1rem, 0.5vw, 0.4rem)', marginTop: 'clamp(1.5rem, 4.5vw, 4rem)', padding: '0 clamp(0.5rem, 3vw, 3rem)', overflow: 'hidden' }}>
            {HEADLINE.map((char, i) => {
              const word2Start = HEADLINE.indexOf(' ') + 1
              const isAccent = i >= word2Start && char !== ' '
              return (
                <span key={i} ref={(el) => (lettersRef.current[i] = el)}
                  className={`hl${isAccent ? ' accent' : ''}`}
                  style={{
                    color: char === ' ' ? 'transparent' : undefined,
                    minWidth: char === ' ' ? 'clamp(0.5rem, 2vw, 1.5rem)' : 'auto',
                    opacity: char === ' ' ? 1 : 0,
                    textShadow: isAccent ? '0 0 40px rgba(255,69,0,0.6)' : '0 4px 30px rgba(0,0,0,0.6)',
                  }}>
                  {char === ' ' ? '\u00A0' : char}
                </span>
              )
            })}
          </div>

          <div ref={taglineRef} style={{ position: 'relative', zIndex: 4, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem', marginTop: 'clamp(0.6rem, 1.5vw, 1.2rem)' }}>
            <div style={{ width: 'clamp(1.5rem, 4vw, 3rem)', height: '1px', background: 'rgba(255,255,255,0.2)' }} />
            <p style={{ color: 'rgba(245,237,224,0.35)', fontSize: 'clamp(0.55rem, 1.2vw, 0.68rem)', letterSpacing: 'clamp(0.2em, 0.6vw, 0.45em)', textTransform: 'uppercase', margin: 0, fontWeight: 700 }}>
              Intelligent Logistics &nbsp;·&nbsp; Real-Time Routing
            </p>
            <div style={{ width: 'clamp(1.5rem, 4vw, 3rem)', height: '1px', background: 'rgba(255,255,255,0.2)' }} />
          </div>

          {/* CAR — scroll drives it left → right in straight line */}
          <div ref={carRef} style={{ position: 'absolute', top: '50%', left: '38%', transform: 'translate(-50%, -50%)', width: 'clamp(220px, 60vw, 760px)', zIndex: 5, willChange: 'transform' }}>
            <img src="/car.png" alt="Delivery vehicle" className="car-img" />
          </div>

          <div ref={badgeRef} style={{ position: 'absolute', top: 'clamp(5rem, 12vw, 10rem)', right: 'clamp(1.5rem, 5vw, 4rem)', zIndex: 20, width: 'clamp(64px, 7vw, 88px)', height: 'clamp(64px, 7vw, 88px)' }}>
            <svg viewBox="0 0 100 100" width="100%" height="100%">
              <defs><path id="circle-text" d="M 50,50 m -37,0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0" /></defs>
              <circle cx="50" cy="50" r="46" fill="none" stroke="rgba(255,69,0,0.25)" strokeWidth="0.8"/>
              <circle cx="50" cy="50" r="38" fill="none" stroke="rgba(255,69,0,0.12)" strokeWidth="0.5"/>
              <g className="badge-ring">
                <text fontSize="8.5" fontFamily="'Syne', sans-serif" fontWeight="700" fill="rgba(255,69,0,0.7)" letterSpacing="3">
                  <textPath href="#circle-text">FAST · SMART · RELIABLE · </textPath>
                </text>
              </g>
              <text x="50" y="46" textAnchor="middle" fontSize="11" fontFamily="'Barlow Condensed', sans-serif" fontWeight="900" fill="var(--orange)" fontStyle="italic">EST.</text>
              <text x="50" y="60" textAnchor="middle" fontSize="11" fontFamily="'Barlow Condensed', sans-serif" fontWeight="900" fill="rgba(245,237,224,0.9)" fontStyle="italic">2024</text>
            </svg>
          </div>

          <div id="stats-grid" style={{ position: 'relative', zIndex: 20, marginTop: 'auto', display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1px', width: '100%', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
            {STATS.map((stat, i) => (
              <div key={i} ref={(el) => (statsRef.current[i] = el)} className="stat-card">
                <div style={{ fontSize: '0.55rem', fontWeight: 700, letterSpacing: '0.25em', color: 'var(--orange)', textTransform: 'uppercase', marginBottom: '0.5rem' }}>{String(i + 1).padStart(2, '0')}</div>
                <div className="stat-val">{stat.value}</div>
                <div style={{ fontSize: 'clamp(0.6rem, 1.1vw, 0.68rem)', color: 'rgba(245,237,224,0.35)', lineHeight: 1.5, marginTop: '0.3rem', fontWeight: 400 }}>{stat.label}</div>
              </div>
            ))}
          </div>

          <div style={{ position: 'absolute', bottom: 'clamp(1.2rem, 2.5vw, 2rem)', right: 'clamp(1.2rem, 3vw, 2.5rem)', zIndex: 20, display: 'flex', alignItems: 'center', gap: '0.6rem', fontSize: '0.55rem', letterSpacing: '0.3em', color: 'rgba(255,255,255,0.2)', textTransform: 'uppercase', fontWeight: 700 }}>
            <span>Scroll</span>
            <div style={{ width: '2.5rem', height: '1px', background: 'linear-gradient(90deg, rgba(255,255,255,0.2), rgba(255,69,0,0.6))' }} />
            <div className="hint-dot" style={{ width: '7px', height: '7px', borderRadius: '50%', backgroundColor: 'var(--orange)', boxShadow: '0 0 10px var(--orange)' }} />
          </div>

        </div>
      </div>

      <div style={{ backgroundColor: '#0c0b09', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 'clamp(3rem, 8vw, 6rem) clamp(1.5rem, 5vw, 4rem)', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: '600px', height: '300px', background: 'radial-gradient(ellipse, rgba(255,69,0,0.07) 0%, transparent 70%)', pointerEvents: 'none' }} />
        <div style={{ textAlign: 'center', maxWidth: '700px', position: 'relative', zIndex: 1 }}>
          <p style={{ fontFamily: "'Syne', sans-serif", fontSize: 'clamp(0.55rem, 1.5vw, 0.65rem)', letterSpacing: '0.4em', color: 'var(--orange)', textTransform: 'uppercase', marginBottom: '1.2rem', fontWeight: 700 }}>Our Platform</p>
          <h2 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 900, fontStyle: 'italic', fontSize: 'clamp(2.5rem, 7vw, 6rem)', letterSpacing: '-0.01em', color: 'var(--cream)', lineHeight: 0.95, marginBottom: '2rem', textShadow: '0 0 80px rgba(255,69,0,0.2)' }}>
            Smarter Logistics.<br />
            <span style={{ color: 'var(--orange)' }}>Zero</span> Compromise.
          </h2>
          <p style={{ fontFamily: "'Syne', sans-serif", fontSize: 'clamp(0.78rem, 1.5vw, 0.9rem)', color: 'rgba(245,237,224,0.3)', lineHeight: 1.9, fontWeight: 400 }}>
            ItzFizz reimagines last-mile delivery with intelligent routing, real-time analytics, and a platform that puts your fleet in full control — from the first mile to the final drop.
          </p>
        </div>
      </div>
    </>
  )
}
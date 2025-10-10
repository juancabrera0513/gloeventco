// src/components/TestimonialsCarousel.jsx
import React, { useEffect, useRef, useState, useLayoutEffect } from 'react'

// Clamp sin plugin
const clampStyle = (lines) => ({
  display: '-webkit-box',
  WebkitLineClamp: lines,
  WebkitBoxOrient: 'vertical',
  overflow: 'hidden',
})

export default function TestimonialsCarousel({
  items = [],
  title = 'What clients say',
  kicker = '',
  autoPlay = false,
  interval = 5000,
  linesSm = 6,
  linesMd = 6,
  linesLg = 6,
}) {
  const scrollerRef = useRef(null)
  const cardRefs = useRef([])
  const [index, setIndex] = useState(0)
  const [expanded, setExpanded] = useState({}) // { [i]: true|false }

  // líneas por breakpoint
  const getClampLines = () => {
    if (typeof window === 'undefined') return linesSm
    if (window.matchMedia('(min-width:1024px)').matches) return linesLg
    if (window.matchMedia('(min-width:768px)').matches) return linesMd
    return linesSm
  }
  const [clampLines, setClampLines] = useState(getClampLines)
  useEffect(() => {
    const on = () => setClampLines(getClampLines())
    const md = window.matchMedia('(min-width:768px)')
    const lg = window.matchMedia('(min-width:1024px)')
    md.addEventListener?.('change', on)
    lg.addEventListener?.('change', on)
    return () => { md.removeEventListener?.('change', on); lg.removeEventListener?.('change', on) }
  }, [])

  // helpers carrusel
  const scrollToIndex = (i, behavior = 'smooth') => {
    const el = scrollerRef.current
    const card = cardRefs.current[i]
    if (!el || !card) return
    const left = card.offsetLeft - (el.clientWidth - card.clientWidth) / 2
    el.scrollTo({ left, behavior })
  }
  const goTo = (i) => {
    const t = (i + items.length) % items.length
    setIndex(t)
    scrollToIndex(t)
  }
  const next = () => goTo(index + 1)
  const prev = () => goTo(index - 1)

  useLayoutEffect(() => {
    if (!items.length) return
    scrollToIndex(0, 'auto')
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [items.length])

  // autoplay
  useEffect(() => {
    if (!autoPlay || items.length <= 1) return
    const id = setInterval(() => goTo(index + 1), interval)
    return () => clearInterval(id)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoPlay, interval, items.length, index])

  // sync por scroll manual
  useEffect(() => {
    const root = scrollerRef.current
    if (!root) return
    let raf = 0
    const onScroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const center = root.scrollLeft + root.clientWidth / 2
        let best = 0, bestDist = Infinity
        cardRefs.current.forEach((node, i) => {
          if (!node) return
          const mid = node.offsetLeft + node.clientWidth / 2
          const d = Math.abs(center - mid)
          if (d < bestDist) { bestDist = d; best = i }
        })
        setIndex(best)
      })
    }
    root.addEventListener('scroll', onScroll, { passive: true })
    return () => { cancelAnimationFrame(raf); root.removeEventListener('scroll', onScroll) }
  }, [])

  // ---- Card ----
  const Card = ({ t, i }) => {
    const imgSrc = t.image || t.photo || t.avatar
    const alt = t.alt || t.name || 'Testimonial'
    const objPos = t.objectPosition || 'center'
    const isOpen = !!expanded[i]

    const openScrollHeights =
      'max-h-64 sm:max-h-72 md:max-h-[250px] lg:max-h-[260px] xl:max-h-[270px] overflow-auto pr-1.5'

    return (
      <article
        ref={(n) => (cardRefs.current[i] = n)}
        id={`testimonial-slide-${i}`}
        data-idx={i}
        role="listitem"
        aria-roledescription="slide"
        aria-label={`${t.name || 'Testimonial'} (${i + 1} of ${items.length})`}
        aria-posinset={i + 1}
        aria-setsize={items.length}
        tabIndex={i === index ? 0 : -1}
        className="snap-center shrink-0 basis-[90%] sm:basis-[86%] md:basis-[72%] lg:basis-[60%] xl:basis-[52%] 2xl:basis-[48%]"
      >
        <div className="grid grid-rows-[auto_1fr] md:grid-rows-none md:grid-cols-2 rounded-2xl overflow-hidden neon-border glo-hover md:h-[360px]">
          {/* Imagen como background */}
          <div
            role="img"
            aria-label={alt}
            className="w-full h-56 sm:h-64 md:h-full"
            style={{
              backgroundImage: imgSrc ? `url("${imgSrc}")` : undefined,
              backgroundSize: 'cover',
              backgroundPosition: objPos,
              backgroundRepeat: 'no-repeat',
            }}
          />

          {/* Columna texto */}
          <div className="glass bg-black/30 backdrop-blur p-4 sm:p-5 md:p-6 min-w-0 grid grid-rows-[1fr_auto]">
            {/* QUOTE */}
            <div
              className={`relative min-h-0 ${isOpen ? openScrollHeights : 'overflow-hidden'}`}
              style={isOpen ? { scrollbarGutter: 'stable', WebkitOverflowScrolling: 'touch' } : undefined}
            >
              <blockquote
                className="m-0 leading-relaxed text-[15px] sm:text-base md:text-lg text-gray-100"
                style={isOpen ? undefined : clampStyle(clampLines)}
              >
                {t.quote}
              </blockquote>

              {!isOpen && (
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-16"
                  style={{
                    background:
                      'linear-gradient(to bottom, rgba(10,10,15,0) 0%, rgba(10,10,15,0.88) 60%, rgba(10,10,15,0.96) 100%)',
                  }}
                />
              )}
            </div>

            {/* FOOTER + botón */}
            <div className="mt-4">
              <div className="min-w-0">
                <div className="font-semibold leading-tight truncate">{t.name}</div>
                {(t.role || t.company || t.event) && (
                  <div className="text-xs text-gray-300 truncate">
                    {[t.role, t.company, t.event].filter(Boolean).join(' • ')}
                  </div>
                )}
              </div>

              <button
                type="button"
                className="mt-3 block w-fit ml-auto text-xs sm:text-sm underline underline-offset-4 glo-hover-soft px-2 py-1 rounded focus:outline-none focus:ring-2 focus:ring-cyan-400/60"
                onClick={() => setExpanded((s) => ({ ...s, [i]: !s[i] }))}
                aria-expanded={isOpen}
                aria-controls={`testimonial-slide-${i}`}
              >
                {isOpen ? 'Read less' : 'Read more'}
              </button>
            </div>
          </div>
        </div>
      </article>
    )
  }

  return (
    <section className="border-b border-white/5" aria-labelledby="testimonials-heading">
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="text-center">
          {kicker && <p className="text-xs tracking-widest text-gray-500">{kicker}</p>}
          <h2 id="testimonials-heading" className="font-display text-3xl md:text-4xl mt-2 neon-text-cyan">
            {title}
          </h2>
        </div>

        {/* Status para lectores de pantalla */}
        <p className="sr-only" aria-live="polite">
          Slide {index + 1} of {items.length}
        </p>

        <div
          className="relative mt-10"
          role="region"
          aria-roledescription="carousel"
          aria-label="Client testimonials"
        >
          <div
            id="testimonials-track"
            ref={scrollerRef}
            role="list"
            className="flex gap-4 sm:gap-5 px-1 py-2 overflow-x-auto overflow-y-hidden snap-x snap-mandatory scroll-smooth overscroll-x-contain [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]"
            tabIndex={0}
            style={{ touchAction: 'pan-x' }}
            onKeyDown={(e) => {
              if (e.key === 'ArrowRight') { e.preventDefault(); next() }
              if (e.key === 'ArrowLeft')  { e.preventDefault(); prev() }
            }}
          >
            {items.map((t, i) => (
              <Card key={(t.name || 't') + i} t={t} i={i} />
            ))}
          </div>

          {/* Flechas (40×40 ya es OK para touch) */}
          {items.length > 1 && (
            <>
              <button
                type="button"
                aria-label="Previous testimonial"
                onClick={prev}
                className="hidden sm:flex absolute left-2 top-1/2 -translate-y-1/2 z-10 items-center justify-center h-10 w-10 rounded-lg neon-border bg-white/5 backdrop-blur glo-hover"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <path d="M15 18l-6-6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </button>
              <button
                type="button"
                aria-label="Next testimonial"
                onClick={next}
                className="hidden sm:flex absolute right-2 top-1/2 -translate-y-1/2 z-10 items-center justify-center h-10 w-10 rounded-lg neon-border bg-white/5 backdrop-blur glo-hover"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </button>
            </>
          )}

          {/* Dots — área táctil ≥44px con punto visual dentro */}
          <div className="mt-6 flex justify-center gap-2" role="group" aria-label="Slides navigation">
            {items.map((_, i) => {
              const active = i === index
              return (
                <button
                  key={i}
                  onClick={() => goTo(i)}
                  aria-label={`Go to slide ${i + 1}`}
                  aria-current={active ? 'true' : undefined}
                  className="relative p-3 sm:p-3.5 rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70"
                >
                  <span
                    aria-hidden="true"
                    className={[
                      'block h-2.5 w-2.5 rounded-full transition-all',
                      active
                        ? 'bg-[var(--color-neon-cyan)] shadow-[var(--shadow-glow)] scale-100'
                        : 'bg-white/30 hover:bg-white/50 scale-90',
                    ].join(' ')}
                  />
                </button>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

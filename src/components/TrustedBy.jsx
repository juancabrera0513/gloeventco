// src/components/TrustedBy.jsx
import { useEffect, useMemo, useRef } from 'react'

const LOGOS = [
  {
    src: 'https://growthzonecmsprodeastus.azureedge.net/sites/1165/2025/04/The-Chamber-Logo_Tagline.png',
    alt: 'Kirkwood-Des Peres Area Chamber of Commerce',
    mono: true,
  },
  {
    src: 'https://assets.livenationcdn.com/uploads/d7b685d8-d12a-41cf-9d91-0fb20315bb99.svg',
    alt: 'Hollywood Casino Amphitheater',
    mono: true,
  },
  {
    src: 'https://www.daveandbusters.com/content/dam/dnb/logos/DnB%20Logo%20FY25.png',
    alt: "Dave & Buster’s",
    mono: false,
  },
  {
    src: 'https://bbk12e1-cdn.myschoolcdn.com/ftpimages/769/logo/LS%20logo-01.png',
    alt: 'Lutheran High School South',
    mono: true,
  },
]

export default function TrustedBy({
  title = 'Trusted by',
  speed = 40,                                   // px/seg
  boxClass = 'h-14 w-44 md:h-16 md:w-52',       // tamaño visual uniforme
  gapClass = 'gap-10 md:gap-12',
  auto = true,
}) {
  const viewportRef = useRef(null)
  const trackRef = useRef(null)
  const pauseRef = useRef(false)
  const rafRef = useRef(0)

  const loopLogos = useMemo(() => LOGOS.concat(LOGOS), [])

  useEffect(() => {
    if (!auto) return
    const viewport = viewportRef.current
    const track = trackRef.current
    if (!viewport || !track) return

    let last = performance.now()
    const step = (ts) => {
      const dt = (ts - last) / 1000
      last = ts
      if (!pauseRef.current) {
        viewport.scrollLeft += speed * dt
        const half = track.scrollWidth / 2
        if (viewport.scrollLeft >= half) viewport.scrollLeft -= half
      }
      rafRef.current = requestAnimationFrame(step)
    }
    rafRef.current = requestAnimationFrame(step)
    return () => cancelAnimationFrame(rafRef.current)
  }, [auto, speed])

  return (
    <section className="border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 py-10">
        <div className="text-center text-xs uppercase tracking-widest text-gray-500">
          {title}
        </div>

        <div
          ref={viewportRef}
          className="relative mt-6 overflow-hidden"
          onMouseEnter={() => (pauseRef.current = true)}
          onMouseLeave={() => (pauseRef.current = false)}
          onTouchStart={() => (pauseRef.current = true)}
          onTouchEnd={() => (pauseRef.current = false)}
          onTouchCancel={() => (pauseRef.current = false)}
        >
          {/* fade lateral sin fondo */}
          <div className="pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]" />

          <ul
            ref={trackRef}
            className={`flex ${gapClass} items-center w-max px-4 py-2`}
            aria-label="Client logos"
          >
            {loopLogos.map((logo, i) => (
              <li key={`${logo.alt}-${i}`} className="shrink-0">
                <div className={`${boxClass} flex items-center justify-center px-3`}>
                  <img
                    src={logo.src}
                    alt={logo.alt}
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                    className={[
                      // tamaño y ajuste
                      'max-h-full max-w-full object-contain',
                      // transición y “pop”
                      'transition duration-200 ease-out hover:scale-[1.04]',
                      // estado base: gris/ligero
                      'opacity-80',
                      logo.mono ? 'grayscale' : '',
                      // hover: colores originales + glow suave
                      'hover:opacity-100 hover:grayscale-0',
                      'hover:[filter:drop-shadow(0_0_12px_rgba(0,229,255,.6))]',
                    ].join(' ')}
                  />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

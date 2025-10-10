// src/components/TrustedBy.jsx
import { useEffect, useMemo, useRef, useState } from 'react'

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
  speed = 40,                                   // px/seg (se usa para calcular duración)
  boxClass = 'h-14 w-44 md:h-16 md:w-52',       // tamaño uniforme
  gapClass = 'gap-10 md:gap-12',
}) {
  const wrapRef = useRef(null)
  const trackRef = useRef(null)
  const [paused, setPaused] = useState(false)

  // Track duplicado para bucle infinito
  const loopLogos = useMemo(() => LOGOS.concat(LOGOS), [])

  // Calcula duración = (ancho de medio track) / speed
  useEffect(() => {
    const wrap = wrapRef.current
    const track = trackRef.current
    if (!wrap || !track) return

    // El track completo contiene 2x logos; la animación recorre el 50% (medio track)
    const halfWidth = track.scrollWidth / 2
    const duration = Math.max(halfWidth / Math.max(speed, 10), 20) // mínimo 20s
    wrap.style.setProperty('--marquee-duration', `${duration}s`)
  }, [speed, loopLogos.length])

  return (
    <section className="border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 py-20">
        {/* Título centrado con estilo neón */}
        <div className="flex justify-center">
          <h2 id="trusted-by-heading" className="neon-sign cyan text-3xl md:text-4xl lg:text-5xl">
            {title}
          </h2>
        </div>

        {/* Carrusel */}
        <div
          ref={wrapRef}
          className="relative mt-10 overflow-hidden group"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onTouchStart={() => setPaused(true)}
          onTouchEnd={() => setPaused(false)}
          onTouchCancel={() => setPaused(false)}
          aria-labelledby="trusted-by-heading"
          role="region"
        >
          {/* Fade lateral sin fondo */}
          <div className="pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]" />

          {/* Track animado */}
          <ul
            ref={trackRef}
            className={[
              'flex items-center w-max px-4 py-2',
              gapClass,
              'trustedby-marquee',
              paused ? 'trustedby-paused' : '',
            ].join(' ')}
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
                      'max-h-full max-w-full object-contain',
                      'transition duration-200 ease-out hover:scale-[1.04]',
                      'opacity-80',
                      logo.mono ? 'grayscale' : '',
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

// src/components/Header.jsx
import { Link, NavLink } from 'react-router-dom'
import { useState } from 'react'
import GlowButton from './GlowButton'
import { PHONE, BOOK_SELFIE, BOOK_SILENT, LOGO_TEXT } from '../lib/constants'

const logoSrc = '/images/logo.webp'

export default function Header() {
  const [open, setOpen] = useState(false)

  const scrollTop = () => {
    // forzar scroll to top incluso si ya estamos en la misma ruta
    try {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } catch {
      // no-op
    }
  }

  const closeMobile = () => setOpen(false)

  const linkBase = 'px-2 py-1 rounded underline-offset-4'
  const linkClasses = (isActive) =>
    `${linkBase} glo-hover-soft hover:underline ${isActive ? 'text-white' : 'text-gray-300'}`

  const nav = (
    <nav className="flex flex-col gap-4 lg:flex-row lg:items-center lg:gap-6">
      <NavLink
        end
        to="/"
        className={({ isActive }) => linkClasses(isActive)}
        onClick={() => {
          scrollTop()
          closeMobile()
        }}
      >
        Home
      </NavLink>

      <NavLink to="/services"  className={({ isActive }) => linkClasses(isActive)} onClick={closeMobile}>
        Services
      </NavLink>

      <NavLink to="/portfolio" className={({ isActive }) => linkClasses(isActive)} onClick={closeMobile}>
        Portfolio
      </NavLink>

      <NavLink to="/faq"       className={({ isActive }) => linkClasses(isActive)} onClick={closeMobile}>
        FAQ
      </NavLink>

      <NavLink to="/contact"   className={({ isActive }) => linkClasses(isActive)} onClick={closeMobile}>
        Contact
      </NavLink>

      <div className="flex gap-2 pt-2 lg:pt-0">
        <GlowButton href={BOOK_SELFIE} external appearance="glass">Selfie Station</GlowButton>
        <GlowButton href={BOOK_SILENT} external variant="pink">Silent Disco</GlowButton>
      </div>
    </nav>
  )

  return (
    <header className="sticky top-0 z-50 bg-[color:var(--color-base-bg)]/70 backdrop-blur border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link
          to="/"
          className="flex items-center gap-3"
          aria-label="Glo Event Co — Home"
          onClick={() => {
            scrollTop()
            closeMobile()
          }}
        >
          {/* Logo más grande, sin cuadro y sin glow */}
          <img
            src={logoSrc}
            alt="Glo Event Co logo"
            className="h-10 w-auto sm:h-11 md:h-12"
            fetchPriority="high"
            decoding="async"
            draggable={false}
          />
          <span className="font-display text-xl md:text-2xl tracking-widest neon-text-cyan">
            {LOGO_TEXT}
          </span>
        </Link>

        <button
          className="lg:hidden p-2 rounded neon-border glo-hover"
          onClick={() => setOpen(v => !v)}
          aria-expanded={open}
          aria-label="Toggle navigation"
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path d="M3 6h18M3 12h18M3 18h18" />
          </svg>
        </button>

        <div className="hidden lg:block">{nav}</div>
      </div>

      {open && (
        <div className="lg:hidden border-top border-white/5 px-4 pb-4">
          {nav}
          <a
            href={`tel:${PHONE}`}
            className="mt-3 inline-block text-sm text-gray-300 glo-hover-soft px-2 py-1 rounded"
            onClick={closeMobile}
          >
            Call {PHONE}
          </a>
        </div>
      )}
    </header>
  )
}

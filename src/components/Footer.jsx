// src/components/Footer.jsx
import { ADDRESS_HTML, EMAIL, PHONE } from '../lib/constants'

export default function Footer() {
  // Clase accesible y consistente para links “tocables”
  const tapLink =
    'inline-flex items-center h-11 px-3 rounded-lg ' + // ≥44px alto
    'text-gray-300 hover:text-white hover:bg-white/5 ' + // contraste + hover suave
    'glo-hover-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70'

  return (
    <footer className="border-t border-white/5 bg-base-bg">
      <div className="max-w-7xl mx-auto px-4 py-10 grid gap-8 md:grid-cols-3">
        {/* Col 1 — Brand */}
        <div>
          <h3 className="font-display text-lg neon-text-cyan">Glo Event Co</h3>
          <p className="text-sm text-gray-300 mt-2">
            Silent disco & modern photo booth rentals in St. Louis & nearby areas.
          </p>
        </div>

        {/* Col 2 — Contact */}
        <div>
          <h4 className="font-semibold text-gray-200">Contact</h4>

          {/* Dirección: eliminamos sangrías/márgenes internos del HTML inyectado */}
          <div
            className="
              mt-2 text-sm text-gray-300 space-y-1
              [&_*]:m-0                    /* quita márgenes internos (p, br, etc.) */
              [&_a]:inline-flex [&_a]:items-center [&_a]:h-11 [&_a]:px-3 [&_a]:rounded-lg
              hover:[&_a]:bg-white/5       /* si la dirección trae <a> dentro */
              focus-visible:[&_a]:outline-none focus-visible:[&_a]:ring-2
              focus-visible:[&_a]:ring-cyan-400/70
            "
            dangerouslySetInnerHTML={{ __html: ADDRESS_HTML }}
          />

          {/* Email */}
          <p className="mt-2">
            <a className={tapLink} href={`mailto:${EMAIL}`} aria-label={`Email ${EMAIL}`}>
              {EMAIL}
            </a>
          </p>

          {/* Teléfono */}
          <p className="mt-1">
            <a className={tapLink} href={`tel:${PHONE}`} aria-label={`Call ${PHONE}`}>
              {PHONE}
            </a>
          </p>
        </div>

        {/* Col 3 — Booking */}
        <div>
          <h4 className="font-semibold text-gray-200">Book</h4>
          <ul className="mt-2 text-sm text-gray-300 space-y-1">
            <li>
              <a
                className={tapLink}
                href="https://glo-event-co.checkcherry.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                Availability &amp; Booking
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Barra inferior – mejor contraste */}
      <div className="text-center text-xs text-gray-400 py-4 border-t border-white/5">
        © {new Date().getFullYear()} Glo Event Co
        <span className="mx-2">•</span>
        Site by{' '}
        <a
          href="https://domiwebsites.com"
          target="_blank"
          rel="noopener noreferrer"
          className="
            inline-flex items-center h-10 px-2 rounded-md
            underline underline-offset-4
            text-gray-200 hover:text-white hover:bg-white/5 glo-hover-soft
            focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70
          "
        >
          Domi Websites
        </a>
      </div>
    </footer>
  )
}

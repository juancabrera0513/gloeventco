// src/pages/Home.jsx
import GlowButton from "../components/GlowButton";
import NeonSign from "../components/NeonSign";
import TrustedBy from "../components/TrustedBy";
import OurWork from "../components/OurWork";
import TestimonialsCarousel from "../components/TestimonialsCarousel";
import {
  BOOK_SELFIE,
  BOOK_SILENT,
  OUR_WORK,
  TESTIMONIALS,
} from "../lib/constants";

export default function Home() {
  // JSON-LD “Service” para Photo Booth / Selfie Station (SEO)
  const photoBoothServiceLD = {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: "Photo Booth Rental",
    alternateName: ["Selfie Station", "Photo Booth"],
    provider: {
      "@type": "LocalBusiness",
      name: "Glo Event Co",
      telephone: "314-282-7888",
      email: "info@gloeventco.com",
      address: {
        "@type": "PostalAddress",
        streetAddress: "11123 South Towne Sq. Suite B",
        addressLocality: "St. Louis",
        addressRegion: "MO",
        postalCode: "63123",
        addressCountry: "US",
      },
      url: "https://www.gloeventco.com",
    },
    areaServed: { "@type": "Place", name: "St. Louis, MO" },
    keywords: [
      "photo booth",
      "selfie station",
      "photo booth rental St. Louis",
      "event photo booth",
      "photo booth St. Louis",
    ],
  };

  return (
    <>
      <title>Home | Glo Event Co</title>
      <meta
        name="description"
        content="Silent Disco & Photo Booth (Selfie Station) rentals in St. Louis & nearby areas."
      />
      <link rel="canonical" href="https://www.gloeventco.com" />

      {/* JSON-LD LocalBusiness */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            name: "Glo Event Co",
            telephone: "314-282-7888",
            email: "info@gloeventco.com",
            address: {
              "@type": "PostalAddress",
              streetAddress: "11123 South Towne Sq. Suite B",
              addressLocality: "St. Louis",
              addressRegion: "MO",
              postalCode: "63123",
              addressCountry: "US",
            },
            url: "https://www.gloeventco.com",
            sameAs: ["https://glo-event-co.checkcherry.com"],
          }),
        }}
      />

      {/* JSON-LD Service (Photo Booth / Selfie Station) */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(photoBoothServiceLD),
        }}
      />

      <main className="flex-1 glo-scope">
        {/* HERO */}
        <section className="relative border-b border-white/5 overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 py-20 grid md:grid-cols-2 gap-10 items-center isolate">
            {/* Texto */}
            <div className="relative z-10 min-w-0">
              <p className="text-xs tracking-widest text-gray-400">
                ST. LOUIS & SURROUNDING AREAS
              </p>

              <NeonSign
                as="h1"
                color="cyan"
                flicker="slow"
                className="
                  mt-3 leading-none
                  whitespace-nowrap
                  text-[clamp(1.9rem,9vw,2.6rem)]
                  sm:text-[clamp(2.2rem,8.2vw,3rem)]
                  md:text-6xl
                "
              >
                Glo Event Co
              </NeonSign>

              {/* Subtítulo (incluye Photo Booth para SEO + mantiene Selfie Station) */}
              <p className="mt-3 text-xl sm:text-2xl md:text-3xl text-gray-200">
                <span className="neon-text-pink">Silent Disco</span> &amp;{" "}
                <span className="neon-text-mint">Photo Booth</span>{" "}
              </p>

              {/* línea oculta para SEO extra sin afectar UI */}
              <p className="sr-only">
                Photo Booth rentals in St. Louis by Glo Event Co.
              </p>

              <p className="mt-5 text-gray-400 max-w-xl">
                Modern experiences for weddings, corporate events, and private
                parties. Clean setups, branded overlays, and a vibe that
                elevates your event.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <GlowButton href={BOOK_SELFIE} external appearance="glass">
                  Book Photo Booth
                </GlowButton>
                <GlowButton href={BOOK_SILENT} external variant="pink">
                  Book Silent Disco
                </GlowButton>
              </div>
            </div>

            {/* Media */}
            <div className="relative rounded-2xl glass glo-hover z-0 mt-6 md:mt-0">
              <img
                src="/images/hero.webp"
                alt="Glo Event Co — event setup"
                className="w-full h-[320px] sm:h-[380px] md:h-[420px] object-cover"
                loading="eager"
              />
              <div className="pointer-events-none absolute inset-0 drop-shadow-[0_0_24px_rgba(0,229,255,0.45)]" />
            </div>
          </div>
        </section>

        {/* LOGOS */}
        <TrustedBy />

        {/* Silent Disco */}
        <section className="border-b border-white/5">
          <div className="max-w-7xl mx-auto px-4 py-20 grid md:grid-cols-2 gap-10 items-center">
            <div>
              <h2 className="font-display text-4xl md:text-5xl">
                Silent Disco <span className="neon-text-cyan">Rentals</span>
              </h2>
              <p className="mt-4 text-gray-400">
                Up to <strong>3 channels</strong>, LED headsets, and a clean
                setup that looks great at any venue. Perfect for weddings,
                corporate events, and festivals.
              </p>
              <ul className="mt-5 grid gap-2 text-gray-300">
                <li className="glass rounded-xl px-4 py-2 glo-hover">
                  High-quality wireless headsets
                </li>
                <li className="glass rounded-xl px-4 py-2 glo-hover">
                  Multi-channel (LED color per channel)
                </li>
                <li className="glass rounded-xl px-4 py-2 glo-hover">
                  Discreet equipment, strong signal
                </li>
              </ul>
              <div className="mt-6">
                <GlowButton href={BOOK_SILENT} external variant="pink">
                  View packages
                </GlowButton>
              </div>
            </div>

            <div className="relative rounded-2xl glass glo-hover">
              <img
                src="/images/silent-disco.webp"
                alt="Silent Disco — LED headsets"
                className="w-full h-[300px] sm:h-[340px] md:h-[380px] object-cover"
                loading="lazy"
              />
              <div className="pointer-events-none absolute inset-0 drop-shadow-[0_0_26px_rgba(255,0,230,0.35)]" />
            </div>
          </div>
        </section>

        {/* Selfie Station / Photo Booth */}
        <section className="border-b border-white/5">
          <div className="max-w-7xl mx-auto px-4 py-20 grid md:grid-cols-2 gap-10 items-center">
            <div className="order-2 md:order-1 relative rounded-2xl glass glo-hover">
              <img
                src="/images/photo-booth.png"
                alt="Photo Booth / Selfie Station — modern photo booth"
                className="w-full h-[300px] sm:h-[340px] md:h-[380px] object-cover"
                loading="lazy"
              />
              <div className="pointer-events-none absolute inset-0 drop-shadow-[0_0_26px_rgba(0,229,255,0.35)]" />
            </div>

            <div className="order-1 md:order-2">
              <h2 className="font-display text-4xl md:text-5xl">
                Modern <span className="neon-text-cyan">Photo Booth</span>{" "}

              </h2>
              <p className="mt-4 text-gray-400">
                Photos, GIFs, and boomerangs with brand overlays. Share via
                text/email and a minimal footprint.
              </p>
              <ul className="mt-5 grid gap-2 text-gray-300">
                <li className="glass rounded-xl px-4 py-2 glo-hover">
                  Custom overlays
                </li>
                <li className="glass rounded-xl px-4 py-2 glo-hover">
                  Online gallery
                </li>
                <li className="glass rounded-xl px-4 py-2 glo-hover">
                  Friendly staff and fast setup
                </li>
              </ul>
              <div className="mt-6">
                <GlowButton href={BOOK_SELFIE} external>
                  View packages
                </GlowButton>
              </div>
            </div>
          </div>
        </section>

        <OurWork items={OUR_WORK} />
        <TestimonialsCarousel items={TESTIMONIALS} />

        {/* FINAL CTA */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 text-center">
            <div
              className="
                rounded-2xl px-6 py-10 text-white
                bg-gradient-to-br from-[#1a0b2b] via-[#0d1022] to-[#071a2a]
                shadow-[0_0_36px_rgba(0,229,255,.35)] glo-hover
              "
            >
              <h3 className="font-display text-2xl md:text-3xl">
                Ready to make your event glo?
              </h3>
              <p className="mt-2 text-gray-100">
                Check availability or request a quote in minutes.
              </p>
              <div className="mt-6 flex gap-3 justify-center">
                <GlowButton
                  href={BOOK_SELFIE}
                  external
                  variant="green"
                  appearance="solid"
                >
                  Book Photo Booth
                </GlowButton>
                <GlowButton
                  href={BOOK_SILENT}
                  external
                  variant="pink"
                  appearance="solid"
                >
                  Book Silent Disco
                </GlowButton>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

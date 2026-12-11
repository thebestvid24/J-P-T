import { useRef } from 'react'
import { useLenis } from 'lenis/react'
import { ArrowDownRight, Phone, ShieldCheck, Instagram } from 'lucide-react'
import { gsap, useGSAP } from '../lib/gsap'
import { JPT_BRAND } from '../data/jptData'

export function HeroCinema() {
  const containerRef = useRef<HTMLElement>(null)
  const lenis = useLenis()

  useGSAP(
    () => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (reduced) return

      // Choreographed arrival (elements stay visible by default; animate transform/clip smoothly)
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

      tl.fromTo(
        '.hero-laser',
        { scaleX: 0, transformOrigin: 'left center' },
        { scaleX: 1, duration: 1.1 }
      )
        .fromTo(
          '.hero-stagger',
          { y: 26, opacity: 0.01 },
          { y: 0, opacity: 1, duration: 0.85, stagger: 0.09 },
          '-=0.75'
        )
        .fromTo(
          '.hero-card',
          { y: 24, opacity: 0.01 },
          { y: 0, opacity: 1, duration: 0.8 },
          '-=0.55'
        )

      // Scroll-driven cinema depth parallax
      gsap.to('.hero-bg-plate', {
        yPercent: 18,
        scale: 1.09,
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      })

      gsap.to('.hero-foreground', {
        yPercent: -10,
        opacity: 0.25,
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: '80% top',
          scrub: true,
        },
      })
    },
    { scope: containerRef }
  )

  const handleJump = (target: string) => {
    if (lenis) {
      lenis.scrollTo(target, { duration: 1.25 })
    } else {
      document.querySelector(target)?.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section
      id="top"
      ref={containerRef}
      className="relative min-h-[100svh] w-full overflow-hidden bg-[#0b0c0e] pt-28 pb-14 flex flex-col justify-between"
    >
      {/* Background Architectural Stone Plate */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <img
          src="/images/studio/hero-bathroom.jpg"
          alt="Luxury dark honed basalt bathroom overlooking the Illawarra coast"
          className="hero-bg-plate h-full w-full object-cover object-center will-change-transform"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0b0c0e]/92 via-[#0b0c0e]/68 to-[#0b0c0e]/25" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0b0c0e] via-transparent to-[#0b0c0e]/55" />
        <div className="grout-grid-dark absolute inset-0" />
      </div>

      {/* Main Content */}
      <div className="hero-foreground relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-end px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div className="hero-stagger mb-5 flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 border border-[#c89b62]/45 bg-[#0b0c0e]/75 px-3 py-1.5 font-mono text-[11px] tracking-[0.16em] uppercase text-[#c89b62] backdrop-blur-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-[#c89b62]" />
                Illawarra & South Coast · NSW
              </span>
              <span className="font-mono text-[11px] tracking-[0.14em] uppercase text-[#a9a49a]">
                34.4278° S · 150.8931° E
              </span>
            </div>

            <div className="hero-laser mb-6 h-px w-full max-w-xl bg-gradient-to-r from-[#c89b62] via-[#c89b62]/40 to-transparent" />

            <h1 className="hero-stagger font-display text-[clamp(2.6rem,6.1vw,5.6rem)] font-bold leading-[0.95] tracking-[-0.035em] text-[#f2efe9]">
              Architectural Stone.
              <br />
              <span className="text-[#c89b62]">Laser-True</span> Craft.
            </h1>

            <p className="hero-stagger mt-6 max-w-xl font-sans text-base sm:text-lg leading-relaxed text-[#f2efe9]/82">
              Floor and wall tiling, AS-compliant waterproofing, coastal patios,
              screeding, and bespoke bathrooms engineered for homes across the
              Illawarra & South Coast.
            </p>

            <div className="hero-stagger mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => handleJump('#quote')}
                data-cursor="QUOTE"
                className="group inline-flex items-center gap-3 bg-[#c89b62] px-7 py-4 font-sans text-xs font-bold tracking-[0.12em] uppercase text-[#0b0c0e] transition-all hover:bg-[#d8ae78] cursor-pointer"
              >
                <span>Request Site Measure</span>
                <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </button>

              <a
                href={JPT_BRAND.phoneHref}
                data-cursor="CALL"
                className="inline-flex items-center gap-3 border border-[#f2efe9]/25 bg-[#14161a]/75 px-6 py-4 font-mono text-xs tracking-[0.1em] text-[#f2efe9] backdrop-blur-sm transition-colors hover:border-[#c89b62] hover:text-[#c89b62]"
              >
                <Phone className="h-4 w-4 text-[#c89b62]" />
                <span>{JPT_BRAND.phoneDisplay}</span>
              </a>

              <button
                type="button"
                onClick={() => handleJump('#realisations')}
                className="inline-flex items-center gap-2 px-3 py-3 font-mono text-xs tracking-[0.12em] uppercase text-[#a9a49a] transition-colors hover:text-[#f2efe9] cursor-pointer"
              >
                <span>Explore Portfolio</span>
                <span aria-hidden="true">→</span>
              </button>
            </div>
          </div>

          {/* Right Technical Dispatch Plate */}
          <div className="hero-card lg:col-span-4">
            <div className="border border-[#f2efe9]/15 bg-[#0b0c0e]/82 p-5 sm:p-6 backdrop-blur-md">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#f2efe9]/12 pb-4">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-[#c89b62]" />
                  <span className="font-mono text-[11px] tracking-[0.14em] uppercase text-[#f2efe9]">
                    Scope of Works
                  </span>
                </div>
                <a
                  href={JPT_BRAND.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Open J P T Tiling Illawarra on Instagram"
                  className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#c89b62] hover:underline"
                >
                  <Instagram className="h-3.5 w-3.5" />
                  <span>@jpt_tilingillawarra</span>
                </a>
              </div>

              <dl className="mt-4 space-y-3 text-sm">
                <div className="flex items-baseline justify-between gap-4 border-b border-[#f2efe9]/8 pb-2.5">
                  <dt className="shrink-0 text-[#a9a49a]">Wet Areas</dt>
                  <dd className="text-right font-medium text-[#f2efe9]">
                    Bathrooms, Showers & Waterproofing
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 border-b border-[#f2efe9]/8 pb-2.5">
                  <dt className="shrink-0 text-[#a9a49a]">Surfaces</dt>
                  <dd className="text-right font-medium text-[#f2efe9]">
                    Large-Format Porcelain, Stone & Screed
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="shrink-0 text-[#a9a49a]">Outdoors</dt>
                  <dd className="text-right font-medium text-[#f2efe9]">
                    Patios, Steps & Entry Landings
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Scroll Plumb Cue */}
      <div className="relative z-10 mx-auto mt-10 flex w-full max-w-[1440px] items-center justify-between border-t border-[#f2efe9]/12 px-5 pt-5 sm:px-8 lg:px-12">
        <span className="font-mono text-[11px] tracking-[0.18em] uppercase text-[#a9a49a]">
          Scroll to enter the studio
        </span>
        <div className="flex items-center gap-3">
          <span className="font-mono text-[11px] text-[#c89b62]">01 / 06</span>
          <div className="h-px w-14 bg-[#f2efe9]/25 relative overflow-hidden">
            <div className="absolute inset-y-0 left-0 w-1/2 bg-[#c89b62] animate-pulse" />
          </div>
        </div>
      </div>
    </section>
  )
}

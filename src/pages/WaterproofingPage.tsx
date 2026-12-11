import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { ShieldCheck, ArrowUpRight } from 'lucide-react'
import { PageBanner } from '../components/PageBanner'
import { CamdenProofSection } from '../components/CamdenProofSection'
import { gsap, useGSAP } from '../lib/gsap'

const STANDARDS = [
  {
    code: '01',
    title: 'Perimeter Bond-Breaker & Fillet',
    detail:
      'All internal wall-to-floor and wall-to-wall junctions receive neutral-cure elastomeric bond-breaker joints so building movement never tears the membrane.',
  },
  {
    code: '02',
    title: 'Multi-Coat Wet-Film Thickness',
    detail:
      'Minimum two cross-rolled coats across shower enclosures, full bathroom floors, bath alcoves, and penetrations with verified dry-film curing.',
  },
  {
    code: '03',
    title: 'Waterstops & Puddle Flanges',
    detail:
      'Compliant aluminium waterstop angles at shower thresholds and bathroom doorways prevent moisture migration into surrounding timber or carpet.',
  },
  {
    code: '04',
    title: 'Laser-Graded Screed Falls',
    detail:
      'Hand-compacted sand-cement screeds pitched at 1:80 inside shower zones and 1:100 across general wet floors so drainage is effortless.',
  },
]

export function WaterproofingPage() {
  const listRef = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (reduced) return

      gsap.fromTo(
        '.wp-standard-card',
        { clipPath: 'inset(10% 0% 0% 0%)', y: 20, opacity: 0.1 },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: listRef.current,
            start: 'top 80%',
            once: true,
          },
        }
      )
    },
    { scope: listRef }
  )

  return (
    <>
      <PageBanner
        eyebrow="Wet-Area Engineering · AS 3740"
        title="Waterproofing &"
        accentTitle="Screeding"
        description="A bathroom is only as durable as the membrane and screed hidden beneath the porcelain. Inspect J P T's real Camden project sequence and structural wet-area standards."
        image="/images/ig/project-6.jpg"
        imageAlt="Camden waterproofing membrane and graded screed"
      />

      <CamdenProofSection />

      <section
        ref={listRef}
        className="relative bg-[#0b0c0e] text-[#f2efe9] border-t border-[#f2efe9]/12 py-24 lg:py-28"
      >
        <div className="grout-grid-dark pointer-events-none absolute inset-0" />
        <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
            <div>
              <div className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.16em] uppercase text-[#1e7bc4]">
                <ShieldCheck className="h-4 w-4" />
                <span>Compliance Protocol</span>
              </div>
              <h2 className="mt-2 font-display text-3xl sm:text-5xl font-bold tracking-[-0.03em]">
                Zero-Shortcut Wet-Room Standards
              </h2>
            </div>

            <Link
              to="/quote"
              className="inline-flex items-center gap-2 bg-[#c89b62] px-6 py-3.5 font-sans text-xs font-bold tracking-[0.1em] uppercase text-[#0b0c0e] hover:bg-[#d8ae78]"
            >
              <span>Request Bathroom Quote</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {STANDARDS.map((item) => (
              <div
                key={item.code}
                className="wp-standard-card border border-[#f2efe9]/14 bg-[#14161a] p-6 sm:p-8"
              >
                <span className="font-mono text-xs text-[#1e7bc4]">
                  PROTOCOL {item.code}
                </span>
                <h3 className="mt-2 font-display text-xl font-bold text-[#f2efe9]">
                  {item.title}
                </h3>
                <p className="mt-3 font-sans text-sm leading-relaxed text-[#a9a49a]">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

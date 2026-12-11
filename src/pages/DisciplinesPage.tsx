import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, CheckCircle2 } from 'lucide-react'
import { PageBanner } from '../components/PageBanner'
import { PinnedDisciplines } from '../components/PinnedDisciplines'
import { gsap, useGSAP } from '../lib/gsap'

const MATERIAL_SPECS = [
  {
    material: 'Large-Format Rectified Porcelain',
    formats: '600×600 · 600×1200 · 900×900 · 1200×2400mm',
    joints: '1.5mm – 2.0mm precision clip-levelled',
    bestFor: 'Full-height bathroom walls, open living floors & seamless suites',
  },
  {
    material: 'Natural Stone & Travertine',
    formats: 'Honed, tumbled & vein-cut slabs',
    joints: 'Penetrating sealer + flexible polymer-modified bed',
    bestFor: 'Feature walls, coastal alfresco terraces & architectural entryways',
  },
  {
    material: 'Exterior P4 / P5 Slip-Rated Pavers',
    formats: '20mm structural pavers & step treads',
    joints: 'Expansion movement joints & weatherproof silicone',
    bestFor: 'Patios, balconies, pool surrounds & front landings',
  },
  {
    material: 'Mosaic, Kit-Kat & Feature Splashbacks',
    formats: 'Sheeted ceramics, fluted stone & herringbone',
    joints: 'Epoxy or fine-grain grout, laser-squared lines',
    bestFor: 'Kitchen splashbacks, curved walls, shower niches & laundries',
  },
]

export function DisciplinesPage() {
  const specsRef = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (reduced) return

      gsap.fromTo(
        '.spec-card',
        { clipPath: 'inset(10% 0% 0% 0%)', y: 20, opacity: 0.1 },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: specsRef.current,
            start: 'top 80%',
            once: true,
          },
        }
      )
    },
    { scope: specsRef }
  )

  return (
    <>
      <PageBanner
        eyebrow="Disciplines & Materials · J P T"
        title="Precision Across Every"
        accentTitle="Surface"
        description="Floor and wall tiling, full bathroom rip-outs, AS-compliant waterproofing, sand-cement screeds, exterior patios, laundries, and kitchen splashbacks across Illawarra & South Coast."
        image="/images/ig/project-5.jpg"
        imageAlt="Large-format wall tiling with mechanical levelling clips in Thirroul"
      />

      <PinnedDisciplines />

      <section
        ref={specsRef}
        className="relative bg-[#14161a] text-[#f2efe9] border-t border-[#f2efe9]/12 py-24 lg:py-28"
      >
        <div className="grout-grid-dark pointer-events-none absolute inset-0" />
        <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
            <div>
              <span className="font-mono text-xs tracking-[0.16em] uppercase text-[#c89b62]">
                Material Engineering
              </span>
              <h2 className="mt-2 font-display text-3xl sm:text-5xl font-bold tracking-[-0.03em]">
                Substrates, Formats &amp; Tolerances
              </h2>
            </div>
            <Link
              to="/quote"
              className="inline-flex items-center gap-2 bg-[#c89b62] px-6 py-3.5 font-sans text-xs font-bold tracking-[0.1em] uppercase text-[#0b0c0e] hover:bg-[#d8ae78]"
            >
              <span>Book Site Measure</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {MATERIAL_SPECS.map((item) => (
              <div
                key={item.material}
                className="spec-card border border-[#f2efe9]/15 bg-[#0b0c0e] p-6 sm:p-8"
              >
                <div className="flex items-start justify-between gap-4 border-b border-[#f2efe9]/10 pb-4">
                  <h3 className="font-display text-xl font-bold text-[#f2efe9]">
                    {item.material}
                  </h3>
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#c89b62]" />
                </div>
                <dl className="mt-4 space-y-3 text-sm">
                  <div>
                    <dt className="font-mono text-[11px] uppercase text-[#c89b62]">
                      Formats
                    </dt>
                    <dd className="mt-1 text-[#f2efe9]/90">{item.formats}</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[11px] uppercase text-[#c89b62]">
                      Joints &amp; Setting
                    </dt>
                    <dd className="mt-1 text-[#a9a49a]">{item.joints}</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[11px] uppercase text-[#c89b62]">
                      Applications
                    </dt>
                    <dd className="mt-1 text-[#a9a49a]">{item.bestFor}</dd>
                  </div>
                </dl>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

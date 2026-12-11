import { useRef, useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { ArrowUpRight, Instagram, MapPin, X } from 'lucide-react'
import { gsap, useGSAP } from '../lib/gsap'
import { REALISATIONS, JPT_BRAND, type ProjectItem } from '../data/jptData'

const CATEGORIES = ['All', 'Bathrooms', 'Floors & Screeds', 'Exterior & Patios'] as const
type Category = (typeof CATEGORIES)[number]

export function RealisationsCinema({
  onQuoteProject,
}: {
  onQuoteProject: (projectTitle: string) => void
}) {
  const [filter, setFilter] = useState<Category>('All')
  const [selected, setSelected] = useState<ProjectItem | null>(null)
  const [reelProgress, setReelProgress] = useState(0)
  const sectionRef = useRef<HTMLElement>(null)
  const pinStageRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)

  const filtered =
    filter === 'All'
      ? REALISATIONS
      : REALISATIONS.filter((item) => item.category === filter)

  // Pinned Horizontal Cinema Reel on BOTH Desktop AND Mobile when showing All Works
  useGSAP(
    () => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (reduced) return

      if (filter === 'All') {
        const track = trackRef.current
        const stage = pinStageRef.current
        if (!track || !stage) return

        const getScrollAmount = () => Math.max(0, track.scrollWidth - stage.clientWidth + 24)

        gsap.to(track, {
          x: () => -getScrollAmount(),
          ease: 'none',
          scrollTrigger: {
            trigger: stage,
            start: () => (window.innerWidth < 1024 ? 'top 76px' : 'top 10%'),
            end: () => `+=${Math.max(500, getScrollAmount() * 0.95)}`,
            pin: true,
            scrub: 0.75,
            invalidateOnRefresh: true,
            onUpdate: (self) => setReelProgress(self.progress),
          },
        })
      } else {
        const cards = gsap.utils.toArray<HTMLElement>('.filtered-cinema-card')
        cards.forEach((card) => {
          gsap.fromTo(
            card,
            { clipPath: 'inset(12% 0% 0% 0%)', y: 24, opacity: 0.2 },
            {
              clipPath: 'inset(0% 0% 0% 0%)',
              y: 0,
              opacity: 1,
              duration: 0.8,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: card,
                start: 'top 86%',
                once: true,
              },
            }
          )
        })
      }
    },
    { scope: sectionRef, dependencies: [filter], revertOnUpdate: true }
  )

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <section
      id="realisations"
      ref={sectionRef}
      className="relative bg-[#f2efe9] text-[#121316] border-t border-[#121316]/12 overflow-x-clip"
    >
      <div className="grout-grid-light pointer-events-none absolute inset-0" />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 pt-20 pb-8 sm:px-8 lg:px-12 lg:pt-32">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <span className="font-mono text-xs tracking-[0.16em] uppercase text-[#8b6332]">
              04 / Portfolio · @jpt_tilingillawarra
            </span>
            <h2 className="mt-2 font-display text-3xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.035em] text-[#121316]">
              Illawarra &amp; South Coast Works
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Filter projects by trade">
            {CATEGORIES.map((cat) => {
              const active = filter === cat
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(cat)}
                  className={`relative px-4 py-2.5 font-mono text-xs tracking-[0.08em] uppercase transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#121316] text-[#f2efe9]'
                      : 'border border-[#121316]/18 bg-transparent text-[#121316]/75 hover:border-[#121316]/50 hover:text-[#121316]'
                  }`}
                >
                  {cat}
                </button>
              )
            })}
          </div>
        </div>
      </div>

      {/* Unified Pinned Horizontal Cinema Reel (Mobile + Tablet + Desktop) */}
      {filter === 'All' ? (
        <div ref={pinStageRef} className="relative z-10 pb-16 lg:pb-24 overflow-hidden">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
            {/* Live Horizontal Reel Progress Bar */}
            <div className="mb-4 flex items-center justify-between gap-4">
              <span className="font-mono text-[11px] tracking-[0.14em] uppercase text-[#8b6332]">
                Scroll to glide reel
              </span>
              <div className="flex items-center gap-3">
                <div className="h-[2px] w-28 sm:w-44 bg-[#121316]/15 overflow-hidden">
                  <div
                    className="h-full bg-[#121316] transition-transform duration-75 origin-left"
                    style={{ transform: `scaleX(${Math.max(0.08, reelProgress)})` }}
                  />
                </div>
                <span className="font-mono text-[11px] text-[#121316]/75">
                  0{Math.min(filtered.length, Math.floor(reelProgress * filtered.length) + 1)} / 0{filtered.length}
                </span>
              </div>
            </div>

            <div
              ref={trackRef}
              className="flex w-max gap-5 sm:gap-7 lg:gap-8 py-2 will-change-transform"
            >
              {filtered.map((item, idx) => (
                <article
                  key={item.id}
                  data-cursor="INSPECT"
                  className="group flex flex-col justify-between border border-[#121316]/15 bg-[#e8e3d9] transition-colors duration-300 hover:border-[#121316]/60 w-[82vw] sm:w-[390px] lg:w-[430px] xl:w-[470px] shrink-0"
                >
                  <button
                    type="button"
                    onClick={() => setSelected(item)}
                    className="block w-full text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8b6332]"
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-[#121316]/15 bg-[#14161a]">
                      <img
                        src={item.image}
                        alt={`${item.title} in ${item.suburb}`}
                        loading="lazy"
                        className={`h-full w-full object-cover object-center ${
                          item.id === 'shellharbour-shower' ? 'scale-[1.06]' : ''
                        }`}
                      />
                      <div className="absolute top-3 left-3 flex items-center gap-2 bg-[#0b0c0e]/85 px-3 py-1 font-mono text-[11px] text-[#f2efe9]">
                        <MapPin className="h-3 w-3 text-[#c89b62]" />
                        <span>{item.suburb}</span>
                      </div>
                      <span className="absolute top-3 right-3 bg-[#f2efe9]/92 px-2.5 py-1 font-mono text-[10px] tracking-widest uppercase text-[#121316]">
                        {item.isStudioPlate ? 'Studio Plate' : `0${idx + 1}`}
                      </span>
                    </div>

                    <div className="p-5 sm:p-6">
                      <div className="flex items-center justify-between gap-3">
                        <span className="font-mono text-[11px] tracking-[0.12em] uppercase text-[#8b6332]">
                          {item.category}
                        </span>
                        <span className="font-mono text-[11px] text-[#121316]/60">
                          {item.year}
                        </span>
                      </div>
                      <h3 className="mt-2 font-display text-xl sm:text-2xl font-bold tracking-[-0.02em] text-[#121316]">
                        {item.title}
                      </h3>
                      <p className="mt-2 line-clamp-2 font-sans text-sm leading-relaxed text-[#121316]/75">
                        {item.summary}
                      </p>

                      <div className="mt-4 sm:mt-5 flex items-center justify-between border-t border-[#121316]/12 pt-4">
                        <span className="font-mono text-[11px] tracking-[0.1em] uppercase text-[#121316] group-hover:text-[#8b6332] transition-colors">
                          Inspect Dossier
                        </span>
                        <ArrowUpRight className="h-4 w-4 text-[#121316] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#8b6332]" />
                      </div>
                    </div>
                  </button>
                </article>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="relative z-10 mx-auto max-w-[1440px] px-5 pb-24 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((item) => (
              <article
                key={item.id}
                data-cursor="INSPECT"
                className="filtered-cinema-card group flex flex-col justify-between border border-[#121316]/15 bg-[#e8e3d9] transition-colors duration-300 hover:border-[#121316]/60"
              >
                <button
                  type="button"
                  onClick={() => setSelected(item)}
                  className="block w-full text-left cursor-pointer"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-[#121316]/15 bg-[#14161a]">
                    <img
                      src={item.image}
                      alt={`${item.title} in ${item.suburb}`}
                      className={`h-full w-full object-cover object-center ${
                        item.id === 'shellharbour-shower' ? 'scale-[1.06]' : ''
                      }`}
                    />
                    <div className="absolute top-3 left-3 flex items-center gap-2 bg-[#0b0c0e]/85 px-3 py-1 font-mono text-[11px] text-[#f2efe9]">
                      <MapPin className="h-3 w-3 text-[#c89b62]" />
                      <span>{item.suburb}</span>
                    </div>
                  </div>
                  <div className="p-6">
                    <span className="font-mono text-[11px] tracking-[0.12em] uppercase text-[#8b6332]">
                      {item.category}
                    </span>
                    <h3 className="mt-2 font-display text-xl font-bold tracking-[-0.02em] text-[#121316]">
                      {item.title}
                    </h3>
                    <p className="mt-2 line-clamp-2 font-sans text-sm text-[#121316]/75">
                      {item.summary}
                    </p>
                  </div>
                </button>
              </article>
            ))}
          </div>
        </div>
      )}

      {/* Instagram Live Bar */}
      <div className="relative z-10 border-t border-[#121316]/12 bg-[#e8e3d9] py-6">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-4 px-5 sm:px-8 lg:px-12">
          <div className="flex items-center gap-3">
            <Instagram className="h-5 w-5 text-[#8b6332]" />
            <p className="font-sans text-sm text-[#121316]/85">
              See live progress reels &amp; completed handovers on{' '}
              <strong className="font-semibold text-[#121316]">{JPT_BRAND.handle}</strong>
            </p>
          </div>
          <a
            href={JPT_BRAND.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border border-[#121316] px-5 py-2.5 font-mono text-xs tracking-[0.1em] uppercase text-[#121316] transition-colors hover:bg-[#121316] hover:text-[#f2efe9]"
          >
            <span>Open Instagram</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>

      {/* Project Dossier Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0b0c0e]/85 p-4 sm:p-6 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label={selected.title}
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative grid w-full max-w-4xl max-h-[90vh] overflow-y-auto grid-cols-1 border border-[#f2efe9]/20 bg-[#14161a] text-[#f2efe9] md:grid-cols-12"
            >
              <button
                type="button"
                aria-label="Close project dossier"
                onClick={() => setSelected(null)}
                className="absolute top-3 right-3 z-20 flex h-10 w-10 items-center justify-center border border-[#f2efe9]/20 bg-[#0b0c0e]/90 text-[#f2efe9] hover:border-[#c89b62] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="aspect-[4/3] md:aspect-auto md:col-span-7 bg-[#0b0c0e]">
                <img
                  src={selected.image}
                  alt={selected.title}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="flex flex-col justify-between p-6 sm:p-8 md:col-span-5">
                <div>
                  <div className="flex items-center gap-2 font-mono text-xs tracking-[0.14em] uppercase text-[#c89b62]">
                    <MapPin className="h-3.5 w-3.5" />
                    <span>{selected.suburb}</span>
                  </div>
                  <h3 className="mt-3 font-display text-2xl font-bold tracking-[-0.02em]">
                    {selected.title}
                  </h3>
                  <p className="mt-4 font-sans text-sm leading-relaxed text-[#a9a49a]">
                    {selected.summary}
                  </p>

                  <div className="mt-6 space-y-2 border-t border-[#f2efe9]/12 pt-5">
                    <span className="font-mono text-[11px] tracking-[0.14em] uppercase text-[#a9a49a]">
                      Technical Scope
                    </span>
                    <ul className="space-y-1.5">
                      {selected.specs.map((sp) => (
                        <li key={sp} className="font-mono text-xs text-[#f2efe9]">
                          · {sp}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-8 flex flex-col gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      const title = selected.title
                      setSelected(null)
                      onQuoteProject(title)
                    }}
                    className="w-full bg-[#c89b62] py-3.5 font-sans text-xs font-bold tracking-[0.1em] uppercase text-[#0b0c0e] hover:bg-[#d8ae78] cursor-pointer"
                  >
                    Quote Similar Project
                  </button>
                  <a
                    href={selected.igUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 border border-[#f2efe9]/20 py-3 font-mono text-xs tracking-wider uppercase text-[#f2efe9] hover:border-[#c89b62]"
                  >
                    <Instagram className="h-3.5 w-3.5 text-[#c89b62]" />
                    <span>View Original Post</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

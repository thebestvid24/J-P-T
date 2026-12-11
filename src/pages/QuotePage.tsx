import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { Plus, Minus } from 'lucide-react'
import { PageBanner } from '../components/PageBanner'
import { QuoteSection } from '../components/QuoteSection'

const FAQS = [
  {
    q: 'Do you handle both waterproofing and screeding as well as tiling?',
    a: 'Yes. J P T manages substrate preparation, AS-compliant wet-area waterproofing membranes, laser-graded sand-cement screeds, floor & wall tiling, and final silicone sealing.',
  },
  {
    q: 'Which suburbs across the Illawarra & South Coast do you service?',
    a: 'We regularly work across Thirroul, Austinmer, Wollongong, Figtree, Primbee, Shellharbour, Kiama, and surrounding corridors including Camden.',
  },
  {
    q: 'Can you work with large-format porcelain, natural stone, and exterior pavers?',
    a: 'Yes — from rectified 600×1200mm bathroom wall slabs with mechanical levelling clips to textured P4/P5 exterior stone and entry steps.',
  },
  {
    q: 'How do I book a free quote or site measure?',
    a: 'Call 0466 226 675 directly or complete the quote brief builder below to send your project scope via SMS in one tap.',
  },
]

export function QuotePage({ preselectedNote }: { preselectedNote: string | null }) {
  const [openFaq, setOpenFaq] = useState<number | null>(0)

  return (
    <>
      <PageBanner
        eyebrow="Free Measure & Quote · 0466 226 675"
        title="Start Your"
        accentTitle="Project Brief"
        description="Share your tiling scope, suburb, and approximate floor or wall area to receive an on-site measure across Illawarra & the South Coast."
        image="/images/studio/hero-bathroom.jpg"
        imageAlt="Architectural dark basalt bathroom"
      />

      <QuoteSection preselectedNote={preselectedNote} />

      <section className="relative bg-[#0b0c0e] text-[#f2efe9] border-t border-[#f2efe9]/12 py-20 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <span className="font-mono text-xs tracking-[0.16em] uppercase text-[#c89b62]">
                Common Questions
              </span>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-[-0.025em]">
                Before We Measure
              </h2>
            </div>

            <div className="lg:col-span-8 divide-y divide-[#f2efe9]/12 border-y border-[#f2efe9]/12">
              {FAQS.map((item, idx) => {
                const isOpen = openFaq === idx
                return (
                  <div key={item.q} className="py-5">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 text-left cursor-pointer"
                    >
                      <span className="font-display text-lg font-semibold text-[#f2efe9]">
                        {item.q}
                      </span>
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center border border-[#f2efe9]/20 text-[#c89b62]">
                        {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.p
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.25 }}
                          className="overflow-hidden pt-3 font-sans text-sm leading-relaxed text-[#a9a49a]"
                        >
                          {item.a}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

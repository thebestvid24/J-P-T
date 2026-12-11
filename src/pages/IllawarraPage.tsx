import { Link } from 'react-router-dom'
import { ArrowUpRight, Phone } from 'lucide-react'
import { PageBanner } from '../components/PageBanner'
import { IllawarraCorridor } from '../components/IllawarraCorridor'
import { JPT_BRAND } from '../data/jptData'

export function IllawarraPage() {
  return (
    <>
      <PageBanner
        eyebrow="Local Specialists · NSW"
        title="Serving Illawarra &"
        accentTitle="South Coast"
        description="Based in the Illawarra corridor, J P T partners with homeowners, builders, and renovators from Thirroul and Wollongong down to Shellharbour, Kiama, and Camden."
        image="/images/studio/coastal-patio.jpg"
        imageAlt="Coastal Illawarra travertine terrace overlooking South Coast cliffs"
      />

      <IllawarraCorridor />

      <section className="relative bg-[#14161a] text-[#f2efe9] border-t border-[#f2efe9]/12 py-20">
        <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-6 px-5 sm:px-8 lg:flex-row lg:items-center lg:px-12">
          <div>
            <span className="font-mono text-xs tracking-[0.16em] uppercase text-[#c89b62]">
              Direct Local Dispatch
            </span>
            <h2 className="mt-2 font-display text-2xl sm:text-4xl font-bold tracking-[-0.03em]">
              Need an On-Site Measure This Week?
            </h2>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href={JPT_BRAND.phoneHref}
              className="inline-flex items-center gap-2 border border-[#f2efe9]/25 bg-[#0b0c0e] px-6 py-4 font-mono text-xs tracking-wider text-[#f2efe9] hover:border-[#c89b62]"
            >
              <Phone className="h-4 w-4 text-[#c89b62]" />
              <span>{JPT_BRAND.phoneDisplay}</span>
            </a>
            <Link
              to="/quote"
              className="inline-flex items-center gap-2 bg-[#c89b62] px-6 py-4 font-sans text-xs font-bold tracking-[0.1em] uppercase text-[#0b0c0e] hover:bg-[#d8ae78]"
            >
              <span>Prepare Quote Brief</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}

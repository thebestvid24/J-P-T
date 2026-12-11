import { Link } from 'react-router-dom'
import { JPT_BRAND } from '../data/jptData'

const FOOTER_ROUTES = [
  { label: 'Home', to: '/' },
  { label: 'Disciplines', to: '/disciplines' },
  { label: 'Waterproofing', to: '/waterproofing' },
  { label: 'Realisations', to: '/realisations' },
  { label: 'Illawarra', to: '/illawarra' },
  { label: 'Free Quote', to: '/quote' },
]

export function Footer() {
  return (
    <footer className="relative bg-[#0b0c0e] text-[#f2efe9] border-t border-[#f2efe9]/12 pt-16 pb-10 overflow-hidden">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-10 border-b border-[#f2efe9]/12 pb-12 md:grid-cols-12">
          <div className="md:col-span-4 flex items-start gap-4">
            <img
              src={JPT_BRAND.profileLogo}
              alt="J P T Tiling Illawarra"
              className="h-14 w-14 rounded-full border border-[#f2efe9]/20 object-cover"
            />
            <div>
              <h3 className="font-display text-xl font-bold tracking-[0.06em]">
                {JPT_BRAND.fullName}
              </h3>
              <p className="mt-1.5 max-w-xs font-sans text-sm text-[#a9a49a]">
                {JPT_BRAND.tagline}
              </p>
            </div>
          </div>

          <div className="md:col-span-3 space-y-2.5">
            <span className="font-mono text-[11px] tracking-[0.14em] uppercase text-[#c89b62]">
              Navigation
            </span>
            <ul className="grid grid-cols-2 gap-y-2 gap-x-4">
              {FOOTER_ROUTES.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="font-sans text-sm text-[#f2efe9]/80 transition-colors hover:text-[#c89b62]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3 space-y-2">
            <span className="font-mono text-[11px] tracking-[0.14em] uppercase text-[#c89b62]">
              Service Area
            </span>
            <p className="font-sans text-sm text-[#f2efe9]/85">
              Illawarra · South Coast · Thirroul · Wollongong · Shellharbour · Primbee · Camden
            </p>
          </div>

          <div className="md:col-span-2 space-y-2 md:text-right">
            <span className="font-mono text-[11px] tracking-[0.14em] uppercase text-[#c89b62]">
              Contact
            </span>
            <p>
              <a
                href={JPT_BRAND.phoneHref}
                className="font-mono text-base font-medium text-[#f2efe9] hover:text-[#c89b62]"
              >
                {JPT_BRAND.phoneDisplay}
              </a>
            </p>
            <p>
              <a
                href={JPT_BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-xs text-[#a9a49a] hover:text-[#c89b62]"
              >
                {JPT_BRAND.handle}
              </a>
            </p>
          </div>
        </div>

        {/* Oversized Architectural Monogram */}
        <div className="py-8 border-b border-[#f2efe9]/10">
          <p className="font-display text-[clamp(3.2rem,11vw,9.5rem)] font-extrabold leading-[0.88] tracking-[-0.04em] text-[#f2efe9]/10 select-none">
            J P T TILING
          </p>
        </div>

        {/* Bottom Bar with required TY DEV attribution */}
        <div className="mt-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center pr-14 sm:pr-0">
          <p className="font-mono text-xs text-[#a9a49a]">
            © {new Date().getFullYear()} J P T Tiling Illawarra. All rights reserved.
          </p>

          <p className="font-mono text-xs text-[#a9a49a]">
            Réalisé par{' '}
            <a
              href={JPT_BRAND.footerCreditUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#c89b62] underline underline-offset-4 transition-colors hover:text-[#f2efe9]"
            >
              {JPT_BRAND.footerCreditName}
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}

import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { gsap, useGSAP } from '../lib/gsap'

interface PageBannerProps {
  eyebrow: string
  title: string
  accentTitle?: string
  description: string
  image: string
  imageAlt: string
}

export function PageBanner({
  eyebrow,
  title,
  accentTitle,
  description,
  image,
  imageAlt,
}: PageBannerProps) {
  const bannerRef = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (reduced) return

      gsap.fromTo(
        '.banner-stagger',
        { y: 20, opacity: 0.1 },
        { y: 0, opacity: 1, duration: 0.8, stagger: 0.08, ease: 'power3.out' }
      )

      gsap.to('.banner-bg-img', {
        yPercent: 16,
        scale: 1.08,
        ease: 'none',
        scrollTrigger: {
          trigger: bannerRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      })
    },
    { scope: bannerRef }
  )

  return (
    <section
      ref={bannerRef}
      className="relative overflow-hidden bg-[#0b0c0e] text-[#f2efe9] pt-32 pb-16 sm:pt-36 sm:pb-20 border-b border-[#f2efe9]/12"
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <img
          src={image}
          alt={imageAlt}
          className="banner-bg-img h-full w-full object-cover object-center opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0b0c0e]/95 via-[#0b0c0e]/78 to-[#0b0c0e]/45" />
        <div className="grout-grid-dark absolute inset-0" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <Link
          to="/"
          className="banner-stagger inline-flex items-center gap-2 font-mono text-xs tracking-[0.14em] uppercase text-[#a9a49a] transition-colors hover:text-[#c89b62]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Home</span>
        </Link>

        <div className="mt-6 max-w-3xl">
          <span className="banner-stagger block font-mono text-xs tracking-[0.16em] uppercase text-[#c89b62]">
            {eyebrow}
          </span>
          <h1 className="banner-stagger mt-3 font-display text-4xl sm:text-6xl font-bold leading-[0.98] tracking-[-0.035em]">
            {title}
            {accentTitle ? (
              <>
                {' '}
                <span className="text-[#c89b62]">{accentTitle}</span>
              </>
            ) : null}
          </h1>
          <p className="banner-stagger mt-5 max-w-2xl font-sans text-base sm:text-lg leading-relaxed text-[#f2efe9]/80">
            {description}
          </p>
        </div>
      </div>
    </section>
  )
}

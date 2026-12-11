import { useState, useEffect, type FormEvent } from 'react'
import { Phone, Instagram, Check, Copy, MessageSquare, ArrowUpRight, MapPin } from 'lucide-react'
import { JPT_BRAND } from '../data/jptData'

const SERVICES = [
  'Bathroom Renovation',
  'Floor & Wall Tiling',
  'Waterproofing & Screed',
  'Coastal Patio / Steps',
  'Splashback / Laundry',
]

export function QuoteSection({ preselectedNote }: { preselectedNote: string | null }) {
  const [selectedService, setSelectedService] = useState(SERVICES[0])
  const [suburb, setSuburb] = useState('Thirroul / Wollongong')
  const [areaSqm, setAreaSqm] = useState(25)
  const [clientName, setClientName] = useState('')
  const [clientPhone, setClientPhone] = useState('')
  const [notes, setNotes] = useState('')
  const [copied, setCopied] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    if (preselectedNote) {
      setNotes(`Reference project: ${preselectedNote}`)
    }
  }, [preselectedNote])

  const briefText = [
    `Hi J P T Tiling Illawarra,`,
    `Service: ${selectedService}`,
    `Suburb: ${suburb || 'Illawarra / South Coast'}`,
    `Approx. Area: ${areaSqm} m²`,
    clientName ? `Name: ${clientName}` : null,
    clientPhone ? `Phone: ${clientPhone}` : null,
    notes ? `Notes: ${notes}` : null,
  ]
    .filter(Boolean)
    .join('\n')

  const smsHref = `sms:+61466226675?body=${encodeURIComponent(briefText)}`

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(briefText)
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    } catch {
      // Fallback ignored
    }
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section
      id="quote"
      className="relative bg-[#14161a] text-[#f2efe9] border-t border-[#f2efe9]/12 py-24 lg:py-32"
    >
      <div className="grout-grid-dark pointer-events-none absolute inset-0" />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left Pitch */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <span className="font-mono text-xs tracking-[0.16em] uppercase text-[#c89b62]">
                06 / Book a Site Measure
              </span>
              <h2 className="mt-3 font-display text-3xl sm:text-5xl font-bold tracking-[-0.03em]">
                Ready to Tile With Precision?
              </h2>
              <p className="mt-4 font-sans text-base leading-relaxed text-[#a9a49a]">
                Call J P T directly for fast site measures and free quotes across
                Illawarra &amp; the South Coast, or build your project brief
                here to send via SMS in one tap.
              </p>

              <div className="mt-8 space-y-4">
                <a
                  href={JPT_BRAND.phoneHref}
                  data-cursor="CALL"
                  className="flex items-center justify-between border border-[#c89b62] bg-[#c89b62] p-5 text-[#0b0c0e] transition-colors hover:bg-[#d8ae78]"
                >
                  <div className="flex items-center gap-3">
                    <Phone className="h-5 w-5" />
                    <div>
                      <span className="block font-mono text-[10px] tracking-[0.14em] uppercase">
                        Direct Mobile
                      </span>
                      <span className="font-display text-xl font-bold tracking-tight">
                        {JPT_BRAND.phoneDisplay}
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight className="h-5 w-5" />
                </a>

                <a
                  href={JPT_BRAND.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between border border-[#f2efe9]/18 bg-[#0b0c0e] p-5 text-[#f2efe9] transition-colors hover:border-[#c89b62]"
                >
                  <div className="flex items-center gap-3">
                    <Instagram className="h-5 w-5 text-[#c89b62]" />
                    <div>
                      <span className="block font-mono text-[10px] tracking-[0.14em] uppercase text-[#a9a49a]">
                        Instagram Portfolio
                      </span>
                      <span className="font-mono text-sm font-medium">
                        {JPT_BRAND.handle}
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight className="h-5 w-5 text-[#c89b62]" />
                </a>
              </div>
            </div>

            <div className="mt-8 flex items-center gap-2 font-mono text-xs text-[#a9a49a]">
              <MapPin className="h-3.5 w-3.5 text-[#c89b62]" />
              <span>Illawarra · Wollongong · Shellharbour · Kiama · Camden</span>
            </div>
          </div>

          {/* Right Interactive Quote Brief Builder */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="border border-[#f2efe9]/15 bg-[#0b0c0e] p-6 sm:p-10 space-y-6"
            >
              <div>
                <span className="block font-mono text-xs tracking-[0.14em] uppercase text-[#a9a49a]">
                  1 · Select Trade Scope
                </span>
                <div className="mt-3 flex flex-wrap gap-2">
                  {SERVICES.map((srv) => {
                    const active = selectedService === srv
                    return (
                      <button
                        key={srv}
                        type="button"
                        onClick={() => setSelectedService(srv)}
                        className={`px-3.5 py-2 font-mono text-xs transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#c89b62] text-[#0b0c0e] font-semibold'
                            : 'border border-[#f2efe9]/15 bg-[#14161a] text-[#f2efe9]/80 hover:border-[#c89b62]/60'
                        }`}
                      >
                        {srv}
                      </button>
                    )
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="quote-suburb"
                    className="block font-mono text-xs tracking-[0.12em] uppercase text-[#a9a49a]"
                  >
                    2 · Suburb
                  </label>
                  <input
                    id="quote-suburb"
                    type="text"
                    value={suburb}
                    onChange={(e) => setSuburb(e.target.value)}
                    placeholder="e.g. Thirroul, Shellharbour..."
                    className="mt-2 w-full border border-[#f2efe9]/18 bg-[#14161a] px-4 py-3 font-sans text-sm text-[#f2efe9] placeholder:text-[#a9a49a]/50 focus:border-[#c89b62] focus:outline-none"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between">
                    <label
                      htmlFor="quote-area"
                      className="font-mono text-xs tracking-[0.12em] uppercase text-[#a9a49a]"
                    >
                      3 · Approx. Area
                    </label>
                    <span className="font-mono text-xs font-semibold text-[#c89b62]">
                      {areaSqm} m²
                    </span>
                  </div>
                  <input
                    id="quote-area"
                    type="range"
                    min={5}
                    max={180}
                    step={5}
                    value={areaSqm}
                    onChange={(e) => setAreaSqm(Number(e.target.value))}
                    className="mt-5 w-full accent-[#c89b62] cursor-pointer"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="quote-name"
                    className="block font-mono text-xs tracking-[0.12em] uppercase text-[#a9a49a]"
                  >
                    Your Name
                  </label>
                  <input
                    id="quote-name"
                    type="text"
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    placeholder="Full name"
                    className="mt-2 w-full border border-[#f2efe9]/18 bg-[#14161a] px-4 py-3 font-sans text-sm text-[#f2efe9] placeholder:text-[#a9a49a]/50 focus:border-[#c89b62] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="quote-phone"
                    className="block font-mono text-xs tracking-[0.12em] uppercase text-[#a9a49a]"
                  >
                    Callback Number
                  </label>
                  <input
                    id="quote-phone"
                    type="tel"
                    value={clientPhone}
                    onChange={(e) => setClientPhone(e.target.value)}
                    placeholder="04XX XXX XXX"
                    className="mt-2 w-full border border-[#f2efe9]/18 bg-[#14161a] px-4 py-3 font-sans text-sm text-[#f2efe9] placeholder:text-[#a9a49a]/50 focus:border-[#c89b62] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="quote-notes"
                  className="block font-mono text-xs tracking-[0.12em] uppercase text-[#a9a49a]"
                >
                  Tile Format / Timeline Notes
                </label>
                <textarea
                  id="quote-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="e.g. 600x600 porcelain, walk-in shower, rip-out needed..."
                  className="mt-2 w-full border border-[#f2efe9]/18 bg-[#14161a] px-4 py-3 font-sans text-sm text-[#f2efe9] placeholder:text-[#a9a49a]/50 focus:border-[#c89b62] focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 bg-[#c89b62] px-6 py-3.5 font-sans text-xs font-bold tracking-[0.1em] uppercase text-[#0b0c0e] transition-colors hover:bg-[#d8ae78] cursor-pointer"
                >
                  <span>Prepare Quote Brief</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>

                <a
                  href={smsHref}
                  className="inline-flex items-center gap-2 border border-[#f2efe9]/25 px-5 py-3.5 font-mono text-xs tracking-wider uppercase text-[#f2efe9] transition-colors hover:border-[#c89b62] hover:text-[#c89b62]"
                >
                  <MessageSquare className="h-3.5 w-3.5 text-[#c89b62]" />
                  <span>Send via SMS</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-2 border border-[#f2efe9]/15 px-4 py-3.5 font-mono text-xs tracking-wider uppercase text-[#a9a49a] transition-colors hover:text-[#f2efe9] cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#c89b62]" />
                      <span className="text-[#c89b62]">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy Brief</span>
                    </>
                  )}
                </button>
              </div>

              {submitted && (
                <div className="border border-[#c89b62]/50 bg-[#14161a] p-4 font-sans text-sm text-[#f2efe9]">
                  <p className="font-semibold text-[#c89b62]">
                    Your quote brief is ready.
                  </p>
                  <p className="mt-1 text-[#a9a49a]">
                    Tap <strong>Send via SMS</strong> above or call{' '}
                    <a href={JPT_BRAND.phoneHref} className="underline text-[#f2efe9]">
                      {JPT_BRAND.phoneDisplay}
                    </a>{' '}
                    to lock in your Illawarra site measure.
                  </p>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

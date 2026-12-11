export interface ProjectItem {
  id: string
  title: string
  suburb: string
  category: 'Bathrooms' | 'Floors & Screeds' | 'Exterior & Patios'
  year: string
  image: string
  summary: string
  specs: string[]
  igUrl: string
  isStudioPlate?: boolean
}

export interface DisciplineAct {
  id: string
  code: string
  title: string
  subtitle: string
  description: string
  specs: string[]
  image: string
  imageLabel: string
}

export interface SuburbZone {
  name: string
  postcode: string
  focus: string
  notes: string
  coordinates: string
}

export const JPT_BRAND = {
  name: 'J P T',
  fullName: 'J P T Tiling Illawarra',
  handle: '@jpt_tilingillawarra',
  instagramUrl: 'https://www.instagram.com/jpt_tilingillawarra/',
  phoneDisplay: '0466 226 675',
  phoneHref: 'tel:+61466226675',
  region: 'Illawarra & South Coast NSW',
  tagline: 'Floor and wall tiling · Waterproofing · Patios · Bathrooms & more',
  profileLogo: '/images/ig/profile.jpg',
  footerCreditName: 'TY DEV',
  footerCreditUrl: 'https://ty-dev.site',
} as const

export const DISCIPLINE_ACTS: DisciplineAct[] = [
  {
    id: 'bathrooms',
    code: 'ACT 01',
    title: 'Architectural Bathrooms & Wet Rooms',
    subtitle: 'Full-height rectified porcelain, mitred niches & walk-in showers',
    description:
      'From full rip-outs to final silicone joints, every wet zone is engineered with laser-straight tile alignment, flush recessed niches, and zero-lippage floor falls.',
    specs: ['Mitred 45° Stone Edges', 'Recessed Linear Wastes', 'Epoxy & Flexible Grout'],
    image: '/images/ig/project-2.jpg',
    imageLabel: 'Completed Illawarra Fluted-Glass Bathroom · @jpt_tilingillawarra',
  },
  {
    id: 'patios',
    code: 'ACT 02',
    title: 'Coastal Patios, Steps & Alfresco',
    subtitle: 'Exterior stone & P4/P5 slip-rated porcelain built for salt air',
    description:
      'Seamless indoor-outdoor transitions across coastal balconies, entry landings, and entertaining terraces engineered for drainage, expansion movement, and harsh South Coast UV.',
    specs: ['P4 / P5 Exterior Slip Rating', 'Expansion & Movement Joints', 'Precision Step Bullnose'],
    image: '/images/studio/coastal-patio.jpg',
    imageLabel: 'Coastal Alfresco Travertine Showcase · Illawarra',
  },
  {
    id: 'waterproofing',
    code: 'ACT 03',
    title: 'Certified Waterproofing & Screeding',
    subtitle: 'The invisible foundation that protects your structure for decades',
    description:
      'Before a single tile is laid, substrates are primed, perimeter bond-breakers installed, multi-coat membranes applied to Australian Standard heights, and sand-cement screeds laser-graded to waste.',
    specs: ['AS 3740 Wet-Area Standard', '1:80 – 1:100 Screed Falls', 'Perimeter Bond Breakers'],
    image: '/images/ig/project-6.jpg',
    imageLabel: 'Camden Waterproofing Membrane & Laser Screed · @jpt_tilingillawarra',
  },
  {
    id: 'floors',
    code: 'ACT 04',
    title: 'Large-Format Floor & Wall Precision',
    subtitle: 'Calibrated levelling clips, full adhesive coverage & tight grout lines',
    description:
      'Large-format slabs demand flat tolerances and back-buttered full coverage. Every wall and floor plane is clipped, squared, and checked under raking light.',
    specs: ['1.5mm – 2mm Rectified Joints', 'Mechanical Clip Levelling', '100% Wet-Area Coverage'],
    image: '/images/ig/project-5.jpg',
    imageLabel: 'Thirroul Large-Format Wall Installation · @jpt_tilingillawarra',
  },
]

export const REALISATIONS: ProjectItem[] = [
  {
    id: 'illawarra-suite',
    title: 'Fluted Glass & Slate Bathroom',
    suburb: 'Illawarra',
    category: 'Bathrooms',
    year: '2026',
    image: '/images/ig/project-2.jpg',
    summary:
      'Full bathroom renovation pairing large-format veined grey wall tiles with dark slate-tone floor porcelain, recessed shower and bath niches, square tile-insert floor waste, and fluted walk-in glass.',
    specs: ['Wall & Floor Tiling', 'Custom Recessed Niches', 'Tile-Insert Waste'],
    igUrl: 'https://www.instagram.com/jpt_tilingillawarra/p/DgMxMRimlx1/',
  },
  {
    id: 'shellharbour-shower',
    title: 'Brushed Brass Walk-In Wet Room',
    suburb: 'Shellharbour',
    category: 'Bathrooms',
    year: '2026',
    image: '/images/ig/project-3.jpg',
    summary:
      'Floor-to-ceiling warm limestone-look porcelain installation in Shellharbour with frameless shower screen, recessed linear channel drain, and crisp tiled wall niche.',
    specs: ['Walk-In Shower Fall', 'Linear Drain Integration', 'Waterproofing & Screeding'],
    igUrl: 'https://www.instagram.com/jpt_tilingillawarra/reel/DfbKucaoDmp/',
  },
  {
    id: 'thirroul-bathroom',
    title: 'Large-Format Wall Plane Alignment',
    suburb: 'Thirroul',
    category: 'Bathrooms',
    year: '2026',
    image: '/images/ig/project-5.jpg',
    summary:
      'Precision large-format porcelain wall tiling in Thirroul executed with mechanical wedge levelling clips for razor-flat lippage-free planes across plumbing penetrations.',
    specs: ['Wedge Levelling System', 'Rectified Wall Porcelain', 'Plumbing Cut Precision'],
    igUrl: 'https://www.instagram.com/jpt_tilingillawarra/p/DdnZu1UoYJI/',
  },
  {
    id: 'camden-floor',
    title: 'Rectified Floor Installation Over Screed',
    suburb: 'Camden',
    category: 'Floors & Screeds',
    year: '2026',
    image: '/images/ig/project-7.jpg',
    summary:
      'Continuation of the Camden wet-area build: rectified light limestone floor slabs installed directly over the graded screed and blue waterproof membrane with uniform joint geometry.',
    specs: ['Lippage-Free Clip Grid', 'Continuous Vein Flow', 'Wet-Area Graded Floor'],
    igUrl: 'https://www.instagram.com/jpt_tilingillawarra/p/DcHblrFzuEP/',
  },
  {
    id: 'camden-screed',
    title: 'Wet-Area Membrane & Graded Screed',
    suburb: 'Camden',
    category: 'Floors & Screeds',
    year: '2026',
    image: '/images/ig/project-6.jpg',
    summary:
      'Pre-tile engineering phase in Camden showing multi-coat blue waterproofing membrane across wet-area walls and floor perimeter, topped with a laser-trowelled fall screed into the shower zone.',
    specs: ['Blue Elastomeric Membrane', 'Controlled Shower Fall', 'Perimeter Waterproof Seal'],
    igUrl: 'https://www.instagram.com/jpt_tilingillawarra/p/DcHbvwBzASw/',
  },
  {
    id: 'primbee-landing',
    title: 'Exterior Entry Step & Landing',
    suburb: 'Primbee',
    category: 'Exterior & Patios',
    year: '2026',
    image: '/images/ig/project-8.jpg',
    summary:
      'Exterior front entry landing and riser steps in Primbee finished in slip-resistant natural stone-look porcelain, framed tightly against dark face brickwork with crisp weatherproof silicone.',
    specs: ['Exterior Slip-Rated Tile', 'Mitred Step Risers', 'Weatherproof Silicone'],
    igUrl: 'https://www.instagram.com/jpt_tilingillawarra/p/DcHbEgyTryn/',
  },
  {
    id: 'south-coast-alfresco',
    title: 'Escarpment-to-Ocean Alfresco Vision',
    suburb: 'South Coast NSW',
    category: 'Exterior & Patios',
    year: 'Studio',
    image: '/images/studio/coastal-patio.jpg',
    summary:
      'Architectural material concept illustrating JPT’s coastal outdoor capabilities: travertine-finish exterior porcelain, recessed strip drainage, and illuminated stepped terraces.',
    specs: ['Architectural Concept', 'Strip Drainage Detail', 'Step Edge Precision'],
    igUrl: 'https://www.instagram.com/jpt_tilingillawarra/',
    isStudioPlate: true,
  },
]

export const WATERPROOFING_LAYERS = [
  {
    id: 'tile',
    step: '04',
    name: 'Rectified Porcelain / Stone Slab',
    spec: '1.5mm–2mm calibrated joint · 100% full-bed C2S1 flexible adhesive',
    detail:
      'Back-buttered and locked with mechanical levelling clips so water runs predictably to the waste with zero lippage.',
    accent: '#f2efe9',
  },
  {
    id: 'screed',
    step: '03',
    name: 'Laser-Graded Sand & Cement Screed',
    spec: '1:80 shower fall · 1:100 main floor fall',
    detail:
      'Hand-compacted sand-cement bed screeded precisely toward floor and linear wastes so water never pools.',
    accent: '#a9a49a',
  },
  {
    id: 'membrane',
    step: '02',
    name: 'Elastomeric Waterproofing Membrane',
    spec: 'AS 3740 compliant · 2-coat minimum + bond breaker',
    detail:
      'Continuous blue waterproof barrier sealing wall-floor junctions, penetrations, hobs, and shower zones before any screed or tile is laid.',
    accent: '#1e7bc4',
  },
  {
    id: 'substrate',
    step: '01',
    name: 'Primed Structural Substrate',
    spec: 'Compressed FC sheet / concrete slab · primed & squared',
    detail:
      'Thoroughly vacuumed, primed, and checked for plumb and deflection prior to membrane application.',
    accent: '#575550',
  },
]

export const ILLAWARRA_ZONES: SuburbZone[] = [
  {
    name: 'Thirroul & Northern Suburbs',
    postcode: '2515',
    focus: 'Coastal Bathrooms & Heritage Renovations',
    notes: 'Austinmer, Thirroul, Bulli & Woonona — salt-air resistant membranes and bespoke wet rooms.',
    coordinates: '34.3167° S · 150.9167° E',
  },
  {
    name: 'Wollongong & Figtree',
    postcode: '2500 / 2525',
    focus: 'Architectural Homes & Multi-Level Floors',
    notes: 'Large-format indoor living floors, splashbacks, laundries, and luxury master ensuites.',
    coordinates: '34.4278° S · 150.8931° E',
  },
  {
    name: 'Primbee & Lake Illawarra',
    postcode: '2502',
    focus: 'Exterior Patios, Steps & Entry Landings',
    notes: 'Weather-sealed entry steps, alfresco entertaining areas, and pool surrounds.',
    coordinates: '34.5000° S · 150.8833° E',
  },
  {
    name: 'Shellharbour & Kiama',
    postcode: '2529 / 2533',
    focus: 'New Builds & Walk-In Showers',
    notes: 'Complete new-home tiling packages, linear drains, and coastal limestone terraces.',
    coordinates: '34.5833° S · 150.8667° E',
  },
  {
    name: 'Camden & Surrounding Corridor',
    postcode: '2570',
    focus: 'Screeding, Waterproofing & Full Refits',
    notes: 'Precision sand-cement screeds, compliant wet-area membranes, and full residence flooring.',
    coordinates: '34.0544° S · 150.6958° E',
  },
]

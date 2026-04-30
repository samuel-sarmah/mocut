import type { FaqItem, GalleryImage, ProcessStep, TrustPillar } from '../types'

export type LandingMetric = {
  value: string
  label: string
}

export type ExperienceCard = {
  eyebrow: string
  title: string
  body: string
  image: string
  imageAlt: string
}

export type InterfacePreview = {
  eyebrow: string
  title: string
  body: string
  points: string[]
}

export const proofPoints = [
  'No public barber directory or profile marketplace',
  'Owner-controlled appointment reassignment and future offboarding path',
  'Client data stays attached to the shop, not to departing staff',
  'Built for mobile booking while preserving back-office control',
]

export const heroImages: GalleryImage[] = [
  {
    id: 'style-fade-closeup',
    src: 'https://images.unsplash.com/photo-1622286342621-4bd786c2447c?auto=format&fit=crop&w=1000&q=80',
    alt: 'Close-up of a textured fade haircut with sharp detailing.',
    category: 'style',
  },
  {
    id: 'style-beard-lineup',
    src: 'https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=1000&q=80',
    alt: 'Barber shaping beard lines with precision clippers.',
    category: 'style',
  },
  {
    id: 'shop-station',
    src: 'https://images.unsplash.com/photo-1517832606299-7ae9b720a186?auto=format&fit=crop&w=1000&q=80',
    alt: 'Modern barber workstation with mirrors and tools.',
    category: 'shop',
  },
  {
    id: 'style-crop',
    src: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=1000&q=80',
    alt: 'Client with contemporary crop haircut and clean taper.',
    category: 'style',
  },
  {
    id: 'shop-waiting-area',
    src: 'https://images.unsplash.com/photo-1559599101-f09722fb4948?auto=format&fit=crop&w=1000&q=80',
    alt: 'Warm barbershop interior with waiting lounge seating.',
    category: 'shop',
  },
  {
    id: 'style-scissor-finish',
    src: 'https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&w=1000&q=80',
    alt: 'Scissor-over-comb finishing work on a classic style.',
    category: 'style',
  },
]

export const trustPillars: TrustPillar[] = [
  {
    label: 'Shop-owned communication',
    title: 'Every confirmation, reminder, and follow-up comes from the shop.',
    body: 'Clients interact with the barbershop brand rather than individual staff accounts, which protects continuity and keeps trust anchored to the business.',
    image: 'https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&w=1000&q=80',
    imageAlt: 'Barbershop front desk team coordinating appointments.',
  },
  {
    label: 'Deliberate privacy',
    title: 'Barbers only receive the information required to perform the appointment.',
    body: 'Shift views are intentionally narrow: first name, service, and timing. Contact details, visit history, and cross-staff visibility remain owner-controlled.',
    image: 'https://images.unsplash.com/photo-1622037022022-61c960bfb2d0?auto=format&fit=crop&w=1000&q=80',
    imageAlt: 'Professional barber reviewing same-day service notes on tablet.',
  },
  {
    label: 'Operational control',
    title: 'Owners keep the calendar, the payment trail, and the client relationship.',
    body: 'Revenue reporting, reassignment, and future automation all live in the shop account so the business never loses access to its own operating data.',
    image: 'https://images.unsplash.com/photo-1521490830772-1cf7c646dd71?auto=format&fit=crop&w=1000&q=80',
    imageAlt: 'Owner reviewing schedule and performance metrics in barbershop.',
  },
]

export const processSteps: ProcessStep[] = [
  {
    number: '01',
    title: 'Choose a service, not a personality contest.',
    body: 'Clients book the service and preferred time. The platform does not expose barber profiles, rankings, or personal contact details.',
    image: 'https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&w=1000&q=80',
    imageAlt: 'Client selecting haircut options from service board.',
  },
  {
    number: '02',
    title: 'The shop assigns the right chair behind the scenes.',
    body: 'Availability is managed by the business so the client experience stays simple while the owner remains in control of staffing and capacity.',
    image: 'https://images.unsplash.com/photo-1633681926022-84c23e8cb2d6?auto=format&fit=crop&w=1000&q=80',
    imageAlt: 'Barber team coordinating assignment board in shop office.',
  },
  {
    number: '03',
    title: 'Access narrows as responsibility narrows.',
    body: 'Owners see the full operating picture. Barbers receive only what they need for the day. Nothing more is exposed by accident.',
    image: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=1000&q=80',
    imageAlt: 'Barber performing detailed finishing on a client haircut.',
  },
]

export const faqs: FaqItem[] = [
  {
    question: 'Why does the booking page avoid showing barber names?',
    answer:
      'Because the brand relationship should stay with the shop. Clients book the service outcome they need, and the business handles internal staffing with discretion.',
  },
  {
    question: 'What reassures clients that the booking is legitimate?',
    answer:
      'The page explains the operating model clearly, sets expectations around assignment and communication, and emphasizes that confirmations and payments flow through the shop itself.',
  },
  {
    question: 'What does a barber actually see?',
    answer:
      'Only the day-of schedule necessary to perform the service: time, first name, service, and status. Contact info and client history remain restricted to the owner side.',
  },
]

export const styleGallery: GalleryImage[] = [
  {
    id: 'style-gallery-1',
    src: 'https://images.unsplash.com/photo-1605497788044-5a32c7078486?auto=format&fit=crop&w=1000&q=80',
    alt: 'Low skin fade with sharp side profile.',
    category: 'style',
  },
  {
    id: 'style-gallery-2',
    src: 'https://images.unsplash.com/photo-1621607512022-b581ff7b9df3?auto=format&fit=crop&w=1000&q=80',
    alt: 'Textured quiff haircut with clean taper.',
    category: 'style',
  },
  {
    id: 'style-gallery-3',
    src: 'https://images.unsplash.com/photo-1517832207067-4db24a2ae47c?auto=format&fit=crop&w=1000&q=80',
    alt: 'Classic side-part haircut styled with volume.',
    category: 'style',
  },
  {
    id: 'style-gallery-4',
    src: 'https://images.unsplash.com/photo-1622287162716-f311baa1a2b8?auto=format&fit=crop&w=1000&q=80',
    alt: 'Barber trimming beard for clean jawline finish.',
    category: 'style',
  },
  {
    id: 'style-gallery-5',
    src: 'https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=1000&q=80',
    alt: 'Crew cut refresh with precision neckline details.',
    category: 'style',
  },
  {
    id: 'style-gallery-6',
    src: 'https://images.unsplash.com/photo-1593702288056-fd1c4bdb7f6f?auto=format&fit=crop&w=1000&q=80',
    alt: 'Contemporary fade and beard blend service result.',
    category: 'style',
  },
]

export const shopGallery: GalleryImage[] = [
  {
    id: 'shop-gallery-1',
    src: 'https://images.unsplash.com/photo-1512690459411-b0fd1c86b8ec?auto=format&fit=crop&w=1000&q=80',
    alt: 'Barbershop interior with exposed brick and mirrors.',
    category: 'shop',
  },
  {
    id: 'shop-gallery-2',
    src: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1000&q=80',
    alt: 'Bright barber stations arranged for team workflow.',
    category: 'shop',
  },
  {
    id: 'shop-gallery-3',
    src: 'https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=1000&q=80',
    alt: 'Client waiting area with warm lighting and seating.',
    category: 'shop',
  },
  {
    id: 'shop-gallery-4',
    src: 'https://images.unsplash.com/photo-1562004760-aceed7bb0fe3?auto=format&fit=crop&w=1000&q=80',
    alt: 'Barber team collaboration in the shop workspace.',
    category: 'shop',
  },
]

export const landingMetrics: LandingMetric[] = [
  {
    value: '2 min',
    label: 'for a client to choose a service and send a request',
  },
  {
    value: '2 views',
    label: 'one for guests, one for staff with narrower access',
  },
  {
    value: '0 profiles',
    label: 'no public barber marketplace or personal inbox sprawl',
  },
]

export const experienceCards: ExperienceCard[] = [
  {
    eyebrow: 'Guest view',
    title: 'The guest lands on outcomes, pricing, and real shop atmosphere.',
    body: 'Style imagery, service cards, and a single booking action replace the long explanation-first approach.',
    image: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Client with a fresh haircut seated in a bright barbershop mirror station.',
  },
  {
    eyebrow: 'Shop control',
    title: 'Assignment stays behind the curtain so the shop keeps operating leverage.',
    body: 'Clients ask for a service and time. SafeCut routes the request through the business instead of turning staff into public listings.',
    image: 'https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Barbershop team coordinating appointments near the front desk.',
  },
  {
    eyebrow: 'Shift access',
    title: 'Barbers open a minimal schedule, owners open the full operating layer.',
    body: 'The same platform powers both sides, but the surfaces are tuned to the responsibility of each role.',
    image: 'https://images.unsplash.com/photo-1622037022022-61c960bfb2d0?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Professional barber checking same-day appointments on a tablet.',
  },
]

export const interfacePreviews: InterfacePreview[] = [
  {
    eyebrow: 'Booking request',
    title: 'Clients choose the visit, not the individual staff member.',
    body: 'The front door feels consumer-grade while keeping the business in charge of staffing and follow-up.',
    points: ['service-first selection', 'clear starting price', 'shop-owned confirmation flow'],
  },
  {
    eyebrow: 'Owner console',
    title: 'The owner sees the whole schedule, contact trail, and service mix.',
    body: 'Revenue visibility and reassignment stay anchored to the shop account where they belong.',
    points: ['full client details', 'calendar oversight', 'assignment control'],
  },
  {
    eyebrow: 'Barber shift view',
    title: 'Barbers open only the slice required to deliver today’s work.',
    body: 'Same-day service, time, and status are visible without exposing the entire client record.',
    points: ['first name only', 'service and status', 'no cross-staff directory'],
  },
]

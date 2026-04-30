export type Role = 'owner' | 'barber'

export type UserSummary = {
  id: number
  role: Role
  first_name: string
  last_name: string
}

export type Service = {
  id: number
  name: string
  duration_minutes: number
  price_cents: number
  description?: string
}

export type OwnerAppointment = {
  id: number
  status: string
  starts_at: string
  ends_at: string
  client: { first_name: string; last_name: string; email: string; phone: string }
  barber: { first_name: string; last_name: string }
  service: { name: string }
}

export type BarberAppointment = {
  id: number
  status: string
  starts_at: string
  ends_at: string
  client_first_name: string
  service_name: string
}

export type AuthPayload = {
  token: string
  user: UserSummary
}

export type TrustPillar = {
  label: string
  title: string
  body: string
  image: string
  imageAlt: string
}

export type ProcessStep = {
  number: string
  title: string
  body: string
  image: string
  imageAlt: string
}

export type FaqItem = {
  question: string
  answer: string
}

export type GalleryImage = {
  id: string
  src: string
  alt: string
  category: 'style' | 'shop'
}

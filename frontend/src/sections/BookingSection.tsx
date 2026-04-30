import type { FormEvent } from 'react'
import type { CSSProperties } from 'react'
import { SectionLabel } from '../components/SectionLabel'
import { LookbookStrip } from '../components/LookbookStrip'
import type { GalleryImage, Service } from '../types'

type BookingSectionProps = {
  services: Service[]
  serviceId: number | ''
  selectedService?: Service
  startsAt: string
  clientFirstName: string
  clientLastName: string
  clientEmail: string
  clientPhone: string
  totalPreview: string
  onCreateBooking: (event: FormEvent<HTMLFormElement>) => void
  onServiceChange: (value: number) => void
  onStartsAtChange: (value: string) => void
  onClientFirstNameChange: (value: string) => void
  onClientLastNameChange: (value: string) => void
  onClientEmailChange: (value: string) => void
  onClientPhoneChange: (value: string) => void
  styleGallery: GalleryImage[]
  shopGallery: GalleryImage[]
}

export function BookingSection({
  services,
  serviceId,
  selectedService,
  startsAt,
  clientFirstName,
  clientLastName,
  clientEmail,
  clientPhone,
  totalPreview,
  onCreateBooking,
  onServiceChange,
  onStartsAtChange,
  onClientFirstNameChange,
  onClientLastNameChange,
  onClientEmailChange,
  onClientPhoneChange,
  styleGallery,
  shopGallery,
}: BookingSectionProps) {
  return (
    <section id="booking" className="content-section booking-section">
      <div className="section-heading reveal" style={{ '--delay': '80ms' } as CSSProperties}>
        <SectionLabel>Book a visit</SectionLabel>
        <h2>An elegant booking panel with clearer expectations.</h2>
        <p className="body-copy section-intro">
          Clients book a service and preferred time. The shop handles assignment internally and follows up through the
          business channel, which keeps the experience consistent and reduces uncertainty about who is handling the appointment.
        </p>
      </div>

      <div className="booking-layout">
        <article className="panel booking-panel reveal" style={{ '--delay': '120ms' } as CSSProperties}>
          <div className="panel-rule" aria-hidden="true" />
          <h3>Client booking request</h3>
          <form onSubmit={onCreateBooking} className="form-grid">
            <label>
              <span>First name</span>
              <input value={clientFirstName} onChange={(event) => onClientFirstNameChange(event.target.value)} required />
            </label>
            <label>
              <span>Last name</span>
              <input value={clientLastName} onChange={(event) => onClientLastNameChange(event.target.value)} />
            </label>
            <label>
              <span>Email</span>
              <input type="email" value={clientEmail} onChange={(event) => onClientEmailChange(event.target.value)} required />
            </label>
            <label>
              <span>Phone</span>
              <input value={clientPhone} onChange={(event) => onClientPhoneChange(event.target.value)} />
            </label>
            <label className="field-wide">
              <span>Service</span>
              <select value={serviceId} onChange={(event) => onServiceChange(Number(event.target.value))}>
                {services.map((service) => (
                  <option key={service.id} value={service.id}>
                    {service.name} · {service.duration_minutes} min
                  </option>
                ))}
              </select>
            </label>
            <label className="field-wide">
              <span>Preferred date and time</span>
              <input type="datetime-local" value={startsAt} onChange={(event) => onStartsAtChange(event.target.value)} required />
            </label>

            <div className="booking-summary field-wide">
              <div>
                <p className="micro-label">Selected service</p>
                <strong>{selectedService?.name ?? 'Select a service'}</strong>
              </div>
              <div>
                <p className="micro-label">Estimated length</p>
                <strong>{selectedService?.duration_minutes ?? '--'} min</strong>
              </div>
              <div>
                <p className="micro-label">Starting price</p>
                <strong>£{totalPreview}</strong>
              </div>
            </div>

            <p className="trust-note field-wide">
              Barber assignment is handled by the shop after you choose the service and time. Confirmations are sent
              through the business channel so communication stays consistent.
            </p>

            <div className="field-wide form-actions">
              <button className="button primary" type="submit">Request appointment</button>
              <p className="body-copy subtle-copy">No public barber profiles. No ambiguity about who owns the appointment.</p>
            </div>
          </form>
        </article>

        <aside className="panel reassurance-panel reveal" style={{ '--delay': '180ms' } as CSSProperties}>
          <div className="panel-rule" aria-hidden="true" />
          <h3>What builds trust on this page</h3>
          <ul className="editorial-list compact">
            <li>Service-first language reduces the feeling of a public staff marketplace.</li>
            <li>Privacy boundaries are explicit, which makes the operating model feel intentional rather than hidden.</li>
            <li>Image-led storytelling shows real style outcomes and real shop context before booking.</li>
          </ul>

          <blockquote className="quote-panel">
            <p>
              “The shop controls the booking, the message trail, and the client record. That clarity is what makes the experience feel dependable.”
            </p>
          </blockquote>
        </aside>
      </div>

      <div id="lookbook" className="lookbook-grid">
        <LookbookStrip title="Haircut style exploration" images={styleGallery} />
        <LookbookStrip title="Barbershop atmosphere" images={shopGallery} />
      </div>
    </section>
  )
}

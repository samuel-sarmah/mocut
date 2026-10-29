import { useEffect, useMemo, useState } from 'react'
import type { FormEvent } from 'react'
import { SectionLabel } from './components/SectionLabel'
import {
  experienceCards,
  faqs,
  heroImages,
  interfacePreviews,
  landingMetrics,
  shopGallery,
  styleGallery,
} from './content/visuals'
import type {
  AuthPayload,
  BarberAppointment,
  OwnerAppointment,
  Role,
  Service,
  UserSummary,
} from './types'

const API_BASE = import.meta.env.VITE_API_BASE ?? 'http://localhost:3000/api/v1'

function App() {
  const [services, setServices] = useState<Service[]>([])
  const [token, setToken] = useState<string>('')
  const [user, setUser] = useState<UserSummary | null>(null)
  const [ownerAppointments, setOwnerAppointments] = useState<OwnerAppointment[]>([])
  const [barberAppointments, setBarberAppointments] = useState<BarberAppointment[]>([])
  const [notice, setNotice] = useState<string>('')

  const [email, setEmail] = useState('owner@safecut.local')
  const [password, setPassword] = useState('ChangeMe123!')

  const [clientFirstName, setClientFirstName] = useState('Jordan')
  const [clientLastName, setClientLastName] = useState('Client')
  const [clientEmail, setClientEmail] = useState('jordan@example.com')
  const [clientPhone, setClientPhone] = useState('+44 7000 000000')
  const [serviceId, setServiceId] = useState<number | ''>('')
  const [startsAt, setStartsAt] = useState('')

  const selectedService = useMemo(
    () => services.find((service) => service.id === Number(serviceId)),
    [serviceId, services],
  )

  const totalPreview = useMemo(() => {
    return selectedService ? (selectedService.price_cents / 100).toFixed(2) : '0.00'
  }, [selectedService])

  const bookingPreviewTime = useMemo(() => {
    if (!startsAt) {
      return 'Choose a time'
    }

    return new Date(startsAt).toLocaleString([], {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  }, [startsAt])

  useEffect(() => {
    void fetchServices()
  }, [])

  const fetchServices = async () => {
    const response = await fetch(`${API_BASE}/shop_services`)
    const payload: Service[] = await response.json()
    setServices(payload)
    if (!serviceId && payload.length > 0) {
      setServiceId(payload[0].id)
    }
  }

  const login = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setNotice('')

    const response = await fetch(`${API_BASE}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    })

    if (!response.ok) {
      setNotice('Login failed. Check credentials.')
      return
    }

    const payload: AuthPayload = await response.json()
    setToken(payload.token)
    setUser(payload.user)
    setNotice(`Signed in as ${payload.user.first_name} (${payload.user.role}).`)
    await fetchDashboard(payload.token, payload.user.role)
  }

  const fetchDashboard = async (authToken: string, role: Role) => {
    const response = await fetch(`${API_BASE}/appointments`, {
      headers: { Authorization: `Bearer ${authToken}` },
    })
    const payload = await response.json()

    if (role === 'owner') {
      setOwnerAppointments(payload as OwnerAppointment[])
      setBarberAppointments([])
      return
    }

    setBarberAppointments(payload as BarberAppointment[])
    setOwnerAppointments([])
  }

  const createBooking = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setNotice('')

    if (!serviceId || !startsAt) {
      setNotice('Choose a service and time.')
      return
    }

    const response = await fetch(`${API_BASE}/appointments`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}) },
      body: JSON.stringify({
        service_id: serviceId,
        client: {
          first_name: clientFirstName,
          last_name: clientLastName,
          email: clientEmail,
          phone: clientPhone,
          marketing_opt_in: false,
        },
        appointment: {
          starts_at: new Date(startsAt).toISOString(),
          deposit_cents: 1000,
        },
      }),
    })

    if (!response.ok) {
      const payload = await response.json()
      setNotice(payload.errors?.join(', ') ?? payload.error ?? 'Could not create booking.')
      return
    }

    setNotice('Booking created. The shop will assign the right barber for your selected time.')
    if (token && user) {
      await fetchDashboard(token, user.role)
    }
  }

  const formatScheduleTime = (value: string) =>
    new Date(value).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })

  return (
    <main className="page-shell">
      <div className="page-noise" aria-hidden="true" />

      <header className="site-header">
        <div className="brand-lockup">
          <p className="brand-name">SafeCut</p>
          <p className="brand-tag">Book by service. Operate with control.</p>
        </div>

        <nav className="site-nav" aria-label="Primary navigation">
          <a href="#discover">Discover</a>
          <a href="#booking">Book</a>
          <a href="#access">Access</a>
        </nav>

        <a className="button ghost header-button" href="#access">Secure access</a>
      </header>

      {notice && <p className="notice-banner reveal">{notice}</p>}

      <section className="hero-stage">
        <div className="hero-copy-panel">
          <SectionLabel>Stay-like first impression</SectionLabel>
          <h1>Discover the shop, then book in one clean flow.</h1>
          <p className="lede lede-compact">
            Guests browse real styles and clear service cards. The business keeps assignment,
            reminders, and customer ownership in the private layer.
          </p>

          <div className="hero-actions">
            <a className="button primary" href="#booking">Book now</a>
            <a className="button ghost" href="#discover">Explore the experience</a>
          </div>

          <div className="metric-row">
            {landingMetrics.map((metric) => (
              <article key={metric.label} className="metric-card">
                <strong>{metric.value}</strong>
                <span>{metric.label}</span>
              </article>
            ))}
          </div>
        </div>

        <div className="hero-visual-panel">
          <article className="hero-primary-media panel">
            <img src={heroImages[0].src} alt={heroImages[0].alt} />
            <div className="media-caption">
              <span className="micro-label">Tonight&apos;s most booked service</span>
              <strong>{selectedService?.name ?? 'Signature cut'}</strong>
              <span>From £{selectedService ? totalPreview : '28.00'}</span>
            </div>
          </article>

          <div className="hero-side-stack">
            <article className="mini-photo-card panel">
              <img src={heroImages[1].src} alt={heroImages[1].alt} />
              <div>
                <p className="micro-label">Real photos, no stock UI</p>
                <strong>Show style outcomes first, then ask for booking details.</strong>
              </div>
            </article>

            <article className="mini-signal-card panel">
              <p className="micro-label">Live request preview</p>
              <ul className="signal-list">
                <li>
                  <span>Guest</span>
                  <strong>{clientFirstName} {clientLastName}</strong>
                </li>
                <li>
                  <span>Service</span>
                  <strong>{selectedService?.name ?? 'Choose a service'}</strong>
                </li>
                <li>
                  <span>Time</span>
                  <strong>{bookingPreviewTime}</strong>
                </li>
              </ul>
            </article>
          </div>
        </div>
      </section>

      <section id="discover" className="content-section">
        <div className="section-heading compact-heading">
          <SectionLabel>How guests browse</SectionLabel>
          <h2>Visual cards replace the old text-heavy introduction.</h2>
        </div>

        <div className="experience-grid">
          {experienceCards.map((card) => (
            <article key={card.title} className="experience-card panel">
              <img src={card.image} alt={card.imageAlt} />
              <div className="experience-copy">
                <p className="micro-label">{card.eyebrow}</p>
                <h3>{card.title}</h3>
                <p className="body-copy">{card.body}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="content-section browse-section">
        <div className="section-heading compact-heading">
          <SectionLabel>Shop + style feed</SectionLabel>
          <h2>People can feel the place before they send a request.</h2>
        </div>

        <div className="browse-grid">
          <div className="style-gallery-grid">
            {styleGallery.slice(0, 4).map((image) => (
              <figure key={image.id} className="gallery-tile panel">
                <img src={image.src} alt={image.alt} loading="lazy" />
              </figure>
            ))}
          </div>

          <article className="shop-story-card panel">
            <img src={shopGallery[0].src} alt={shopGallery[0].alt} loading="lazy" />
            <div className="shop-story-copy">
              <p className="micro-label">Guest surface / operator core</p>
              <h3>A calm front door for clients, strict controls for staff.</h3>
              <p className="body-copy">
                Service, timing, and price stay clear for the guest. Assignment and client ownership stay with the business.
              </p>
              <div className="pill-row">
                <span className="pill">service-first booking</span>
                <span className="pill">shop-owned reminders</span>
                <span className="pill">private staff layer</span>
              </div>
            </div>
          </article>
        </div>
      </section>

      <section id="booking" className="content-section booking-section">
        <div className="section-heading compact-heading">
          <SectionLabel>Book a visit</SectionLabel>
          <h2>One request card. Fast on mobile. Clear on desktop.</h2>
        </div>

        <div className="planner-grid">
          <article className="planner-panel panel">
            <div className="panel-header-row">
              <div>
                <p className="micro-label">Guest booking card</p>
                <h3>Request an appointment</h3>
              </div>
              <span className="pill">mobile-ready flow</span>
            </div>

            <form onSubmit={createBooking} className="form-grid">
              <label>
                <span>First name</span>
                <input value={clientFirstName} onChange={(event) => setClientFirstName(event.target.value)} required />
              </label>
              <label>
                <span>Last name</span>
                <input value={clientLastName} onChange={(event) => setClientLastName(event.target.value)} />
              </label>
              <label>
                <span>Email</span>
                <input type="email" value={clientEmail} onChange={(event) => setClientEmail(event.target.value)} required />
              </label>
              <label>
                <span>Phone</span>
                <input value={clientPhone} onChange={(event) => setClientPhone(event.target.value)} />
              </label>
              <label className="field-wide">
                <span>Service</span>
                <select value={serviceId} onChange={(event) => setServiceId(event.target.value ? Number(event.target.value) : '')}>
                  {services.length === 0 && <option value="">Loading services...</option>}
                  {services.map((service) => (
                    <option key={service.id} value={service.id}>
                      {service.name} · {service.duration_minutes} min
                    </option>
                  ))}
                </select>
              </label>
              <label className="field-wide">
                <span>Date and time</span>
                <input type="datetime-local" value={startsAt} onChange={(event) => setStartsAt(event.target.value)} required />
              </label>

              <div className="booking-summary field-wide">
                <div>
                  <p className="micro-label">Selected service</p>
                  <strong>{selectedService?.name ?? 'Choose a service'}</strong>
                </div>
                <div>
                  <p className="micro-label">Visit length</p>
                  <strong>{selectedService?.duration_minutes ?? '--'} min</strong>
                </div>
                <div>
                  <p className="micro-label">Starting price</p>
                  <strong>£{selectedService ? totalPreview : '0.00'}</strong>
                </div>
              </div>

              <div className="field-wide planner-actions">
                <button className="button primary" type="submit">Send booking request</button>
                <p className="body-copy subtle-copy">The shop confirms the visit and handles assignment in the background.</p>
              </div>
            </form>
          </article>

          <aside className="planner-side-stack">
            <article className="interface-preview-card panel">
              <p className="micro-label">What guests see</p>
              <h3>The booking flow explains itself through structure.</h3>
              <ul className="preview-list">
                <li>Service first.</li>
                <li>Time second.</li>
                <li>Confirmation from the shop.</li>
              </ul>
            </article>

            <article className="side-gallery-card panel">
              <img src={shopGallery[1].src} alt={shopGallery[1].alt} loading="lazy" />
              <div className="side-gallery-copy">
                <p className="micro-label">Shop atmosphere</p>
                <strong>Make the booking request feel like a place guests want to visit.</strong>
              </div>
            </article>
          </aside>
        </div>
      </section>

      <section id="access" className="content-section operations-section">
        <div className="section-heading compact-heading">
          <SectionLabel>Run the shop</SectionLabel>
          <h2>Different roles, different visibility, same platform.</h2>
        </div>

        <div className="interface-grid">
          {interfacePreviews.map((preview) => (
            <article key={preview.title} className="interface-card panel">
              <p className="micro-label">{preview.eyebrow}</p>
              <h3>{preview.title}</h3>
              <p className="body-copy">{preview.body}</p>
              <ul className="preview-list">
                {preview.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="access-grid">
          <article className="login-panel panel">
            <div className="panel-header-row">
              <div>
                <p className="micro-label">Secure access</p>
                <h3>Enter the staff workspace</h3>
              </div>
              <span className="pill">owner and barber login</span>
            </div>

            <form onSubmit={login} className="form-grid single-column">
              <label>
                <span>Email</span>
                <input type="email" value={email} onChange={(event) => setEmail(event.target.value)} required />
              </label>
              <label>
                <span>Password</span>
                <input type="password" value={password} onChange={(event) => setPassword(event.target.value)} required />
              </label>
              <button className="button secondary" type="submit">Open secure workspace</button>
            </form>

            <p className="seed-note">Seeded users: owner@safecut.local and barber@safecut.local with password ChangeMe123!</p>
          </article>

          <article className="access-story-card panel">
            <img src={shopGallery[2].src} alt={shopGallery[2].alt} loading="lazy" />
            <div className="access-story-copy">
              <p className="micro-label">After login</p>
              <h3>Public pages stay visual. Sensitive detail stays private.</h3>
              <p className="body-copy">
                Owners see full client context and assignment. Barbers see only the shift layer needed to execute appointments.
              </p>
            </div>
          </article>
        </div>
      </section>

      <section className="content-section faq-section">
        <div className="section-heading compact-heading">
          <SectionLabel>Questions</SectionLabel>
          <h2>Only the essentials.</h2>
        </div>

        <div className="faq-list">
          {faqs.map((faq) => (
            <details key={faq.question} className="faq-item panel">
              <summary>{faq.question}</summary>
              <p className="body-copy">{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>

      {user?.role === 'owner' && (
        <section className="content-section dashboard-section">
          <SectionLabel>Owner dashboard</SectionLabel>
          <article className="panel dashboard-panel reveal">
            <div className="panel-rule" aria-hidden="true" />
            <div className="dashboard-heading">
              <div>
                <h2>Full visibility for the shop owner</h2>
                <p className="body-copy subtle-copy">
                  Contact details, service context, and assigned barber are visible only at the owner layer.
                </p>
              </div>
              <span className="owner-badge">Signed in as {user.first_name}</span>
            </div>
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Time</th>
                    <th>Client</th>
                    <th>Contact</th>
                    <th>Service</th>
                    <th>Barber</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {ownerAppointments.map((appointment) => (
                    <tr key={appointment.id}>
                      <td>{new Date(appointment.starts_at).toLocaleString()}</td>
                      <td>
                        {appointment.client.first_name} {appointment.client.last_name}
                      </td>
                      <td>
                        {appointment.client.email}
                        <br />
                        {appointment.client.phone}
                      </td>
                      <td>{appointment.service.name}</td>
                      <td>
                        {appointment.barber.first_name} {appointment.barber.last_name}
                      </td>
                      <td>{appointment.status}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </article>
        </section>
      )}

      {user?.role === 'barber' && (
        <section className="content-section dashboard-section">
          <SectionLabel>Barber portal</SectionLabel>
          <article className="panel dashboard-panel reveal">
            <div className="panel-rule" aria-hidden="true" />
            <div className="dashboard-heading">
              <div>
                <h2>Today&apos;s schedule only</h2>
                <p className="body-copy subtle-copy">
                  This view intentionally excludes phone numbers, email addresses, visit history, and cross-staff visibility.
                </p>
              </div>
              <span className="owner-badge">Signed in as {user.first_name}</span>
            </div>
            <ul className="appointments-list">
              {barberAppointments.map((appointment) => (
                <li key={appointment.id} className="appointment-item">
                  <strong>{formatScheduleTime(appointment.starts_at)}</strong>
                  <span>{appointment.client_first_name}</span>
                  <span>{appointment.service_name}</span>
                  <span className="status-pill">{appointment.status}</span>
                </li>
              ))}
            </ul>
          </article>
        </section>
      )}
    </main>
  )
}

export default App

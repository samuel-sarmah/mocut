import { useEffect, useMemo, useState } from 'react'
import type { FormEvent } from 'react'
import { HeroSection } from './sections/HeroSection'
import { PrinciplesSection } from './sections/PrinciplesSection'
import { ProcessSection } from './sections/ProcessSection'
import { BookingSection } from './sections/BookingSection'
import { AccessSection } from './sections/AccessSection'
import { FaqSection } from './sections/FaqSection'
import { SectionLabel } from './components/SectionLabel'
import {
  faqs,
  heroImages,
  processSteps,
  proofPoints,
  shopGallery,
  styleGallery,
  trustPillars,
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

      <HeroSection proofPoints={proofPoints} images={heroImages} />

      {notice && <p className="notice-banner reveal">{notice}</p>}

      <PrinciplesSection pillars={trustPillars} />
      <ProcessSection steps={processSteps} />

      <BookingSection
        services={services}
        serviceId={serviceId}
        selectedService={selectedService}
        startsAt={startsAt}
        clientFirstName={clientFirstName}
        clientLastName={clientLastName}
        clientEmail={clientEmail}
        clientPhone={clientPhone}
        totalPreview={totalPreview}
        onCreateBooking={createBooking}
        onServiceChange={setServiceId}
        onStartsAtChange={setStartsAt}
        onClientFirstNameChange={setClientFirstName}
        onClientLastNameChange={setClientLastName}
        onClientEmailChange={setClientEmail}
        onClientPhoneChange={setClientPhone}
        styleGallery={styleGallery}
        shopGallery={shopGallery}
      />

      <AccessSection
        email={email}
        password={password}
        onEmailChange={setEmail}
        onPasswordChange={setPassword}
        onLogin={login}
      />

      <FaqSection items={faqs} />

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

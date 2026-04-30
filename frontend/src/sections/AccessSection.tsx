import type { FormEvent } from 'react'
import type { CSSProperties } from 'react'
import { SectionLabel } from '../components/SectionLabel'

type AccessSectionProps = {
  email: string
  password: string
  onEmailChange: (value: string) => void
  onPasswordChange: (value: string) => void
  onLogin: (event: FormEvent<HTMLFormElement>) => void
}

export function AccessSection({ email, password, onEmailChange, onPasswordChange, onLogin }: AccessSectionProps) {
  return (
    <section id="access" className="content-section secure-access-section">
      <div className="section-heading reveal" style={{ '--delay': '70ms' } as CSSProperties}>
        <SectionLabel>Secure access</SectionLabel>
        <h2>Operational access for the team, without turning the landing page into a login wall.</h2>
      </div>

      <div className="booking-layout">
        <article className="panel access-copy-panel reveal" style={{ '--delay': '120ms' } as CSSProperties}>
          <div className="panel-rule" aria-hidden="true" />
          <h3>Why staff access is still here</h3>
          <p className="body-copy">
            The owner and the active shift still need a direct route into the platform. What changes is the context:
            the login now sits inside a page that explains the product, the control model, and the privacy posture
            instead of asking users to trust an unexplained blank screen.
          </p>
          <ul className="editorial-list compact">
            <li>Owners: complete calendar, client detail, and operational oversight.</li>
            <li>Barbers: same-day schedule view with minimal service data only.</li>
            <li>Future scope: reassignment, offboarding, and payment automation.</li>
          </ul>
        </article>

        <article className="panel login-panel reveal" style={{ '--delay': '180ms' } as CSSProperties}>
          <div className="panel-rule" aria-hidden="true" />
          <h3>Owner and barber sign-in</h3>
          <form onSubmit={onLogin} className="form-grid single-column">
            <label>
              <span>Email</span>
              <input type="email" value={email} onChange={(event) => onEmailChange(event.target.value)} required />
            </label>
            <label>
              <span>Password</span>
              <input type="password" value={password} onChange={(event) => onPasswordChange(event.target.value)} required />
            </label>
            <button className="button secondary" type="submit">Enter secure workspace</button>
          </form>
          <p className="seed-note">Current seeded credentials: owner@safecut.local and barber@safecut.local with password ChangeMe123!</p>
        </article>
      </div>
    </section>
  )
}

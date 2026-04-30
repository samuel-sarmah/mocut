# SafeCut Project Flow

```mermaid
flowchart TD
    A[Customer or staff opens React frontend] --> B[App mounts]
    B --> C[GET /api/v1/shop_services]
    C --> D[Rails API returns active services]
    D --> E[Booking form shows service options and pricing]

    E --> F{User action}

    F -->|Create booking| G[POST /api/v1/appointments]
    G --> H[Find selected ShopService]
    H --> I[Find or create Client by email]
    I --> J[Build Appointment]
    J --> K[Auto-assign first available active barber]
    K --> L{Valid appointment?}
    L -->|Yes| M[Save appointment]
    M --> N[(PostgreSQL)]
    M --> O[Return owner-style appointment payload]
    O --> P[Frontend shows booking confirmation]
    L -->|No| Q[Return validation or availability error]
    Q --> R[Frontend shows error notice]

    F -->|Staff login| S[POST /api/v1/auth/login]
    S --> T{Valid active user?}
    T -->|No| U[401 Invalid credentials]
    U --> V[Frontend shows login failure]
    T -->|Yes| W[Issue signed bearer token]
    W --> X[Frontend stores token and user role]
    X --> Y[GET /api/v1/appointments with Authorization Bearer token]
    Y --> Z{Role}
    Z -->|Owner| AA[Return full appointment calendar]
    Z -->|Barber| AB[Return today's limited schedule]
    AA --> AC[Owner dashboard shows client contact, service, barber, status]
    AB --> AD[Barber portal shows time, first name, service, status only]

    AC --> AE[PATCH /api/v1/appointments/:id]
    AD --> AE
    AE --> AF{Authorized to update?}
    AF -->|No| AG[403 Forbidden]
    AF -->|Yes| AH[Persist status, notes, or barber changes]
    AH --> AI[Write AuditLog for authenticated changes]
    AI --> N

    subgraph Frontend
      A
      B
      E
      P
      R
      V
      X
      AC
      AD
    end

    subgraph Backend
      C
      D
      G
      H
      I
      J
      K
      L
      M
      Q
      S
      T
      W
      Y
      Z
      AA
      AB
      AE
      AF
      AH
      AI
    end
```

## Notes

- Public users can fetch services and create bookings without authentication.
- Staff authentication uses signed Rails tokens and role-based appointment views.
- Owners see full appointment and client details; barbers get a reduced payload limited to their own day schedule.
- Appointment creation auto-assigns the first active barber without an overlapping slot.
- Authenticated create or update actions can produce audit log records.
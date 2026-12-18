# LifePass — web platform

Front end for LifePass: a patient medical profile, a public emergency view for
responders, a fall-alert page, and five role workspaces (patient, doctor, nurse,
reception, admin).

React 18 + TypeScript + Vite. The visual design is the Figma Make export kept in
`src/style.css`; the application layer on top of it is in `src/styles/app.css`.

## Run

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production bundle in dist/
npm run typecheck  # tsc --noEmit
```

## Configuration

Copy `.env.example` to `.env`:

| Variable | Meaning |
| --- | --- |
| `VITE_API_BASE_URL` | Base URL of the LifePass backend, e.g. `https://api.lifepass.health`. Defaults to `/api`. |
| `VITE_USE_MOCK` | `true` (default) serves every call from the bundled mock adapter. `false` uses the real HTTP adapter. |
| `VITE_MOCK_FAIL` | `1` makes the mock adapter reject every request, to preview loading/error states. |

Nothing else changes when you flip `VITE_USE_MOCK`: the UI talks to one
interface, `LifePassApi`, and never calls `fetch` itself.

## Structure

```
src/
  api/          client.ts (fetch wrapper), adapter.ts (the contract),
                mockAdapter.ts, httpAdapter.ts, types.ts
  components/
    ui/         Icon, Logo, Button, Badge, Avatar, Panel, SectionTitle,
                MetricGrid, DataTable, Field, PageHeader, Timeline,
                StateBlock, InlineNote
    layout/     AppShell, Sidebar, Topbar, ProductSwitcher
  config/       roles.ts — role labels, navigation, metric copy
  data/         mock.ts — the demo dataset behind the mock adapter
  hooks/        useApi (data + loading + error + reload), useAuth, useTheme
  lib/          session.ts — token storage
  pages/        patient/, staff/, admin/, public/, LoginPage, NotFoundPage
  routes/       paths.ts, RequireRole.tsx, AppRoutes.tsx
  types/        domain types shared by UI, API and mock data
```

Routes:

| Path | Screen |
| --- | --- |
| `/login` | Sign in (role chips pick the workspace) |
| `/app/:role/:section?` | Workspace, guarded by the signed-in role; unknown role or section renders the 404 |
| `/emergency/:cardId` | Public emergency profile, no sign-in |
| `/alert/:alertId` | Public fall alert, no sign-in |
| `*` | 404 |

## Backend contract

All requests are JSON. Authenticated calls send `Authorization: Bearer <token>`.
Failures return a non-2xx status with `{ "message": string, "fieldErrors"?: { [field]: string } }`;
the client turns that into an `ApiError` the UI renders inline.

### Auth
| Method | Path | Body | Returns |
| --- | --- | --- | --- |
| POST | `/auth/login` | `{ email, password, role }` | `{ token, user }` |
| POST | `/auth/logout` | — | 204 |
| GET | `/auth/session` | — | `user` |

### Patient (own data)
| Method | Path | Body | Returns |
| --- | --- | --- | --- |
| GET | `/patients/me/overview` | — | `{ metrics[], profile, activity[] }` |
| GET | `/patients/me` | — | `PatientProfile` |
| PATCH | `/patients/me` | `{ bloodType, allergies, conditions, medications }` | `PatientProfile` |
| GET | `/patients/me/emergency-profile` | — | `PatientProfile` |
| PATCH | `/patients/me/emergency-profile` | `{ contactName, contactPhone, shareAllergies, shareConditions, shareMedications }` | `PatientProfile` |
| GET | `/patients/me/activity` | — | `ActivityItem[]` |
| GET | `/patients/me/card` | — | `LifePassCard` |
| POST | `/patients/me/card/replacement` | — | `LifePassCard` |
| GET | `/patients/me/settings` | — | `AppSettings` |
| PATCH | `/patients/me/settings` | `Partial<AppSettings>` | `AppSettings` |

### Staff (doctor, nurse, reception)
| Method | Path | Body / query | Returns |
| --- | --- | --- | --- |
| GET | `/staff/overview` | `?role=doctor\|nurse\|receptionist` | `{ metrics[], queue[], priorities[] }` |
| GET | `/patients` | `?query=` | `PatientRow[]` |
| GET | `/patients/:id` | — | `PatientProfile` |
| GET | `/records` | — | `PatientRecord[]` |
| GET | `/visits` | `?date=today` | `PatientRow[]` |
| GET | `/staff/assigned-patients` | — | `PatientRow[]` |
| GET | `/vitals` | — | `VitalReading[]` |
| POST | `/vitals` | `{ patientId, heartRate, oxygen, bloodPressure, temperature }` | `VitalReading` |
| GET | `/notes` | — | `CareNote[]` |
| POST | `/notes` | `{ patientId, body }` | `CareNote` |
| GET | `/check-ins` | `?date=today` | `CheckInRow[]` |
| GET | `/cards/lookup` | `?cardId=` | `PatientRow` (identity fields only for reception) |
| POST | `/patients` | `{ name, email, dateOfBirth, reason }` | `PatientRow` |

### Admin
| Method | Path | Body / query | Returns |
| --- | --- | --- | --- |
| GET | `/admin/overview` | — | `{ metrics[], chart[], verification[], audit[] }` |
| GET | `/admin/users` | — | `AdminUser[]` |
| POST | `/admin/users` | `{ name, email, role }` | `AdminUser` |
| GET | `/admin/verification` | — | `VerificationRequest[]` |
| POST | `/admin/verification/:id/approve` | — | `VerificationRequest` |
| GET | `/admin/organizations` | — | `Organization[]` |
| GET | `/admin/audit` | `?query=` | `AuditEvent[]` |
| GET | `/admin/settings` | — | `AppSettings` |
| PATCH | `/admin/settings` | `Partial<AppSettings>` | `AppSettings` |

### Public (no auth)
| Method | Path | Returns |
| --- | --- | --- |
| GET | `/public/emergency/:cardId` | `PatientProfile` (approved subset only) |
| GET | `/public/alerts/:alertId` | `FallAlertInfo` |

Field-level access belongs on the server: the UI hides what a role should not
see, but the backend is what enforces it. The fall-alert page says so on screen.

## Demo data

Everything currently rendered comes from `src/data/mock.ts` through
`src/api/mockAdapter.ts`: four patients, one emergency profile and fall alert for
Maya Anderson, a verification queue, audit events and organisations. The mock
adapter also validates input (required fields, email shape) so the form error
states are real.

Sign in with any password: the demo accepts every credential and signs you into
the role you picked.

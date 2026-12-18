# LifePass — Web Platform

Front-end for LifePass: a medical profile, an emergency view, and role dashboards
(patient, doctor, nurse, reception, admin).

Built with Vite + React. The UI is the Figma Make export (`src/App.tsx`) with its
compiled Tailwind v4 stylesheet (`src/style.css`) and the bundled Manrope font.

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Notes

- Demo only: every password is accepted, all data is mock, and there is no backend.
- Access control is enforced by the backend in the real product; the UI only reflects it.

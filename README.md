# Rental Companion Admin Portal

React + Vite + TypeScript web portal for the Car Rental Companion API.

## Setup

```bash
cd admin
npm install
cp .env.example .env   # set VITE_API_URL to your API (default http://localhost:4000)
npm run dev            # http://localhost:5173
```

Sign in with the seeded admin account: `admin@rentalcompanion.app` / `Admin123!`.

## Features

- **Dashboard** — customer/inspection/accident/procedure/media counts, procedure usage and ad performance charts.
- **Customers** — search by name, email, booking reference or registration; drill into a customer's inspections, media, accidents and procedures.
- **Brokers** — create and manage 5-digit broker codes, booking agent emails, banner image/size, and active status for the mobile app.
- **Procedures** — create/edit XML-driven "What To Do If…" procedures with live validation; served to the app via `/procedures/xml`.
- **Advertising** — create, pause and delete house ad slots per placement and view impression/click counts.

# Caldova Web

Caldova Web is the patient-facing ordering and support site for caldova.io. It helps customers browse available medications and care items, place a pharmacy order, manage delivery preferences, and retrieve receipts.

## Features

- City launch landing page with product highlights
- Product pages with care guidance and availability
- Checkout flow for prescription and pharmacy orders
- Account preference updates
- Receipt downloads for completed orders

## Setup

```powershell
npm install
npm run dev
```

Open `http://localhost:3000`.

## Useful commands

```powershell
npm run type-check
npm run build
```

## Project layout

- `app` contains pages and API endpoints
- `components` contains customer-facing UI pieces
- `lib` contains catalog, order, and preference helpers
- `data` contains local operating data for early city launches

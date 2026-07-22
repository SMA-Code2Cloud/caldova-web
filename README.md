# Robobites Web

Robobites Web is the customer-facing ordering and marketing site for robobites.io. It helps guests browse robot-ready meals, place an order, manage preferences, and retrieve receipts.

## Features

- City launch landing page with menu highlights
- Menu item pages with guest reviews
- Checkout handoff for order placement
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

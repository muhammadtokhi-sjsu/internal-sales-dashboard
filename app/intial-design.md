# Initial Design Changes

This document summarizes the UI changes implemented to match the requested SaaS-style dashboard design.

## Overview
- Converted the root layout to a two-column application layout: a fixed left sidebar (navigation) and a main content area with a top bar.
- Replaced the previous placeholder homepage with a Dashboard composed of metric cards, a line-chart card (SVG placeholder), and a recent orders table.
- Focused on a clean, neutral color palette, modern typography, generous spacing, rounded cards, and subtle shadows.

## Files changed
- `app/layout.tsx` — implemented the application scaffold (sidebar, top bar, main area).
- `app/page.tsx` — implemented the Dashboard page with metrics, chart card, and table.

## `app/layout.tsx` — Key changes
- Switched font to Inter (via Next's `next/font/google`) for a clean, modern look.
- Added a left sidebar (`<aside>`) with navigation links: `Dashboard`, `Customers`, `Orders`, `Analytics`.
  - Sidebar uses a slightly darker / elevated surface relative to the main content and contains minimal icons + labels stacked vertically.
- Implemented a thin top bar (`<header>`) spanning the main content area.
  - Left side shows the current page title.
  - Right side shows a small user/email placeholder with a circular avatar.
- Main content is wrapped in a scrollable `<main>` with padding.
- Styling choices use Tailwind utility classes for spacing, rounded corners, subtle shadows, neutral colors, and light borders to create an uncluttered SaaS look.

## `app/page.tsx` — Dashboard details
- Top Row: four evenly spaced metric cards (grid layout).
  - Each card shows a large bold number and a small label.
- Middle Section: a wide chart card containing a centered SVG line chart placeholder.
  - Clean axes and minimal gridlines, subtle area gradient behind the line.
- Bottom Section: "Recent Orders" full-width card with a simple table.
  - Table has clear headers, generous row padding, subtle hover background, and light borders.

## Visual & UX choices
- Colors: neutral background (`bg-gray-50`), white cards (`bg-white`), subtle blue accents for charts/icons.
- Typography: Inter, with clear hierarchy (large numbers, medium headings, smaller metadata).
- Spacing: generous padding on cards and grid gaps to improve scanability.
- Borders & shadows: light borders and soft `shadow-sm` to separate surfaces without heavy depth.

## How to preview
1. Start the Next.js dev server from the project root:

```bash
cd "c:\Users\jtokh\Documents\WEB DESIGN\internal sales dashboard\my-app"
pnpm dev # or `npm run dev` / `yarn dev` depending on your setup
```

2. Open `http://localhost:3000` to view the Dashboard.

## Next steps (optional)
- Add routing and separate pages for `Customers`, `Orders`, and `Analytics`.
- Replace the SVG chart placeholders with real charts (e.g., Chart.js, Recharts, or ApexCharts).
- Wire the metrics and table to real data via an API.
- Improve accessibility: add `aria` labels, keyboard focus states, and better semantic elements for the nav.

---

If you'd like, I can create the stub pages and wire up simple routes next. 
# FinSight AI — Phase 1

Financial Statement Analyzer by Angita Shaw, Qualified Cost and Management Accountant (CMA – ICMAI).

**Turning Financial Data into Management Intelligence.**

## Run locally

Requires Node.js 18 or newer. In this folder, run `npm start` or `pnpm start`. Open http://127.0.0.1:3000/.

The included vendor files make the application runnable without installing packages. To restore development dependencies, use `pnpm install`.

## Phase 1 features

- Responsive, collapsible navigation and professional profile
- Overview dashboard with ten KPI cards and four interactive Chart.js charts
- Company analysis with financial statement summaries, trends, ratios and cash flows
- Company and financial year selectors for Britannia Industries, ITC Limited, Hindustan Unilever Limited and Nestlé India
- FMCG comparison preview with a table and revenue chart
- About page and clearly marked future-phase pages

## Data and scope

All figures are fictional, illustrative demonstration data for FY 2023-24 through FY 2025-26. They do not represent verified company results. Consolidated is the illustrative reporting basis. Company identifiers are stylized for the interface.

Financial values and comparison labels are predefined fixtures. Phase 1 includes no live financial calculation engine, annual report extraction, Excel processing, backend integration or AI API.

## Structure

- `src/fixtures.js` — illustrative company data and display definitions
- `src/app.js` — Preact application views and navigation
- `src/phase-charts.js` — Chart.js adapters
- `src/marks.js` and `src/icons.js` — visual identifiers and icons
- `src/phase.css` — responsive design
- `vendor/` — locally served Preact and Chart.js with licenses
- `server.mjs` — local static server

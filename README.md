<div align="center">

<img src="./assets/hero-banner.svg" alt="NJ // ALPHA DOSSIER — Economic, Demographic & Capital Intelligence Dashboard" width="100%" />

# NJ // ALPHA DOSSIER

**Decision-grade Next.js intelligence dashboard comparing New Jersey against the U.S. baseline across wealth concentration, talent density, industry corridors, taxes, and South Jersey (08081).**

[![Version](https://img.shields.io/badge/Version-0.1.0-10B981?style=for-the-badge&labelColor=0B1320)](./package.json)
[![Next.js](https://img.shields.io/badge/Next.js-16.5-38BDF8?style=for-the-badge&labelColor=0B1320&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.3-38BDF8?style=for-the-badge&labelColor=0B1320&logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-10B981?style=for-the-badge&labelColor=0B1320&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.3-38BDF8?style=for-the-badge&labelColor=0B1320&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Last Commit](https://img.shields.io/github/last-commit/Otterdays/SITE-nj-standout-facts-n-stats?style=for-the-badge&labelColor=0B1320&color=10B981)](https://github.com/Otterdays/SITE-nj-standout-facts-n-stats/commits/main)
[![Stars](https://img.shields.io/github/stars/Otterdays/SITE-nj-standout-facts-n-stats?style=for-the-badge&labelColor=0B1320&color=94A3B8&logo=github&logoColor=white)](https://github.com/Otterdays/SITE-nj-standout-facts-n-stats/stargazers)

<p align="center">
  <a href="#highlights">Highlights</a> &nbsp;·&nbsp;
  <a href="#routes--architecture">Architecture</a> &nbsp;·&nbsp;
  <a href="#quick-start">Quick Start</a> &nbsp;·&nbsp;
  <a href="#scripts">Scripts</a> &nbsp;·&nbsp;
  <a href="#project-structure">Structure</a> &nbsp;·&nbsp;
  <a href="#data-sources">Data Sources</a>
</p>

</div>

---

## Highlights

| Capability | What It Delivers |
| :--- | :--- |
| **Alpha vs. Friction Framing** | Evaluates every metric against the U.S. national baseline — balancing wealth, talent, and corridor reach against tax burden and domestic AGI outflow. |
| **Multi-Lens Filtering** | Filter statewide benchmarks interactively across `Wealth & Capital`, `Talent & Education`, `Demographics`, `Industry & Corridor`, and `Tax & Friction`, plus live keyword search. |
| **County & Corridor Intelligence** | Compare county median household incomes, U.S. multiples, primary edges, and key hubs across `NYC Metro`, `Central / Corridor`, and `Philly Metro`. |
| **Strategic Playbooks** | Interactive selector surfacing target corridors, key metrics, NJEDA incentives, and execution edges for operators and founders. |
| **Hyper-Local South Jersey (08081)** | Dedicated `/south-jersey` view covering ZIP `08081` (Sicklerville / Erial), the 7-county South Jersey footprint, affluent-ring town comparisons sortable by income or home value, anchors, and arbitrage plays. |
| **Cited Primary Bibliography** | Dedicated `/about` page and inline source references linking datasets back to 2024–2026 primary releases. |

---

## Routes & Architecture

```mermaid
flowchart LR
    Data["src/data/ (njData.ts & southJerseyData.ts)"] --> Home["/ — Statewide NJ Dossier"]
    Data --> SJ["/south-jersey — ZIP 08081 & 7-County Brief"]
    Data --> About["/about — Methodology & Full Bibliography"]
    Home --> UI1["DashboardClient.tsx"]
    SJ --> UI2["SouthJerseyClient.tsx"]
```

| Route | Component | Focus |
| :--- | :--- | :--- |
| `/` | `src/components/DashboardClient.tsx` | Statewide NJ vs. U.S. benchmarks, lens filters, county corridor profiles, playbooks & citations |
| `/about` | `src/app/about/page.tsx` | Methodology, baseline vintages & categorized bibliography |
| `/south-jersey` | `src/components/SouthJerseyClient.tsx` | Hyper-local 08081 signals, affluent-ring town table, 7-county overview, anchors & arbitrage plays |

---

## Quick Start

Install dependencies and launch the local development server:

```bash
git clone https://github.com/Otterdays/SITE-nj-standout-facts-n-stats.git
cd SITE-nj-standout-facts-n-stats
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start the Next.js development server on `localhost:3000` |
| `npm run build` | Compile the production bundle with Next.js |
| `npm run lint` | Run ESLint across the repository |
| `npm run start` | Serve the compiled production build |

---

## Project Structure

```text
nj-standout-facts-n-stats/
├── assets/
│   └── hero-banner.svg                 # Bespoke GitHub-safe SVG hero banner
├── public/                             # Static SVG icons & assets
├── src/
│   ├── app/
│   │   ├── about/
│   │   │   └── page.tsx                # Methodology & categorized primary bibliography
│   │   ├── south-jersey/
│   │   │   └── page.tsx                # Hyper-local South Jersey (08081) route
│   │   ├── globals.css                 # Tailwind v4 & dark editorial styling
│   │   ├── layout.tsx                  # Root layout, Geist fonts, nav & footer
│   │   └── page.tsx                    # Statewide dossier entry route
│   ├── components/
│   │   ├── DashboardClient.tsx         # Interactive NJ vs. U.S. dashboard UI
│   │   └── SouthJerseyClient.tsx       # Interactive South Jersey & 08081 UI
│   └── data/
│       ├── njData.ts                   # Typed statewide metrics, counties, playbooks & sources
│       └── southJerseyData.ts          # Typed 08081, 7-county, anchor & arbitrage datasets
├── eslint.config.mjs                   # ESLint configuration
├── next.config.ts                      # Next.js configuration
├── package.json                        # Dependencies & npm scripts
├── README.md                           # Repository documentation
└── tsconfig.json                       # TypeScript configuration
```

---

## Data Sources

Primary datasets referenced across `src/data/njData.ts` and `src/data/southJerseyData.ts` include:

- **Demographics & Income:** U.S. Census Bureau ACS (2024 1-Year / 2025 estimates), Census Reporter, U.S. Bureau of Economic Analysis (BEA 2024–2025).
- **Taxes, Migration & Small Business:** IRS Statistics of Income (SOI), SBA 2025 NJ Profile, Tax Foundation, NJ Dept. of Community Affairs / Division of Taxation (MOD IV).
- **Corridor, CRE & Incentives:** Cushman & Wakefield (Q4 2025), Port Authority of NY & NJ (PANYNJ), NJEDA (2024–2025).

> [!NOTE]
> All data files are statically typed in TypeScript inside `src/data/` — no external database or runtime environment variables are required to run locally.

<div align="center">
  <sub><a href="#nj--alpha-dossier">↑ Back to top</a></sub>
</div>

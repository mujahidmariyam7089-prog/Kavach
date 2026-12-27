# Kavach — Life-Stage Protection Prototype

Concept prototype for an SBI Life business ideation challenge (**IdeationX**). Kavach helps Indian students and first-time earners see how exposed their family is if their income stopped, then closes that gap with a modest starter cover that grows automatically at life events.

**Flow:** Simulate → Start → Grow

> Concept prototype. All figures are illustrative. No real SBI Life products, prices, approvals, or logos are used. Insurance is subject to terms and IRDAI regulations.

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

For a production build check:

```bash
npm run build
npm run start
```

## Pages & routes

| Route | Purpose |
| --- | --- |
| `/` | Editorial landing page, "The quiet gap" stats, Simulate / Start / Grow bands, family teaser, FAQ |
| `/simulate` | 4-step guided gap simulator with live Indian rupee sliders, 5-year income-pause area chart, animated score ring |
| `/cover` | 3 illustrative starter cover tiers (`₹99`, `₹149`, `₹249`/mo), generic UPI autopay mock, confirmation transition |
| `/grow` | Protection Score ring, life-event step-up timeline, consent modal (before/after), score-raising task checklist |
| `/family` | Parent-friendly shared view with larger typography and English / हिन्दी toggle |
| `/pilot` | Judge-facing 5–10 college pilot plan, target metrics, distribution channels, risks & mitigations table |

## Design tokens

### Colors
- Warm ivory ground: `#FBF8F3`
- Soft cream surface: `#F4EFE6`
- Elevated paper card: `#FDFBF8`
- Deep ink text: `#23302B`
- Secondary ink (WCAG AA tuned): `#52625A`
- Hairline border: `#E4DCCD` (1px)
- Muted sage primary: `#A9C1AE` (`#DCE7DE` soft wash, `#6F8F7A` accent, `#466350` AA-compliant button fill & links)
- Dusty blush secondary: `#EBCFC6` (`#F6E9E4` soft wash)
- Powder blue accent: `#C9D8E4` (`#E8EFF4` soft wash)
- Soft butter accent: `#F1E3B8` (`#F8F1DA` soft wash)

### Typography
- Display serif: **Fraunces** (300, 400, 500, optical sizing enabled)
- UI & body sans: **DM Sans** (400, 500, 600, 700, `tabular-nums` for currency & scores)

### Layout & motion
- 8px spacing rhythm, 12-column responsive grid, max content width `1200px`
- Corner radii: `20px–24px` on editorial cards and media, `12px–16px` on inputs/tiles, `9999px` on buttons/pills/rings
- Soft short shadow: `0 8px 24px rgba(35, 48, 43, 0.06)`
- Transitions: 300–650ms ease-out fades/rises, scroll reveals, score count-up, SVG ring stroke fill; honors `prefers-reduced-motion`

## Generated illustrations (WebP)

All 7 soft matte gouache editorial illustrations are located in `public/images/`:

1. `hero-desk.webp` — Young Indian graduate studying at an evening desk with brass lamp, chai, and money plant.
2. `step-simulate.webp` — Overhead still life of blank linen notebook, pencil, ceramic tea cup, compass, and sage envelope.
3. `step-start.webp` — Two natural hands holding a terracotta pot with a young sapling.
4. `step-grow.webp` — Flourishing potted tree beside a sunlit Indian apartment windowsill.
5. `family-dinner.webp` — Indian father, mother, and adult daughter sharing evening dinner under a pendant lamp.
6. `commute-metro.webp` — Young Indian professional seated peacefully beside a sunlit metro window.
7. `balcony-home.webp` — Quiet Indian apartment balcony at dusk with two steaming mugs of chai and marigolds.

## What is mocked in this prototype

- **Scoring & gap math:** Simplified educational rule of thumb (`src/lib/kavach-math.ts`), not actuarial pricing or underwriting.
- **Starter premiums & cover amounts:** Illustrative placeholders (`₹99`, `₹149`, `₹249`/month for `10 lakh`, `25 lakh`, `50 lakh`).
- **UPI autopay mandate:** Local form confirmation only; no bank, UPI app, or payment gateway is called.
- **Life-event step-ups, KYC, nominee tasks:** Stored client-side in `localStorage` (`kavach_prototype_state_v1`).
- **Shared family view & callback:** Reads the same browser's local state; no multi-user backend or real phone callback occurs.

## Data citation

Market statistics on the landing page cite: **Bajaj Capital Suraksha Kavach Report 2025; Business Standard**.

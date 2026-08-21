# Spent: Net Worth — Strategic Handoff

A premium interactive handoff document for the **Spent** YouTube documentary series initiative.

## Overview

**Spent** (working title: **Net Worth**) is an evergreen documentary series profiling celebrities through the lens of their spending habits and financial decision-making. Each episode chronicles the rise, peak, fall, and present-day reality of subjects whose financial journeys make for compelling storytelling.

**Target:** YouTube + Streaming + Licensing  
**Niche:** Finance & Business (highest CPM tier)  
**Audience:** 25–54, college-educated professionals, above-average household income  
**Format:** 25–40 minute premium episodes  
**Publishing:** 2 episodes per month

## What's Included

This handoff contains:

- **Interactive Landing Page** — Scrollable design with animated metrics, revenue model visualization, and production workflow
- **3D Hero Animation** — Trend Coaster visualization as the hero section (auto-plays on load, loops)
- **Metrics Dashboard** — Animated cards showing target metrics, KPIs, and benchmarks
- **Revenue Breakdown** — Interactive visualization of income stream distribution
- **Production Workflow** — Step-by-step outline of documentary production pipeline
- **Highest CPM Niches** — Market positioning data and sponsorship opportunities
- **Success Framework** — Strategic principles for sustainable documentary brands

## Project Philosophy

> **Story First.** Emotion over information. People over topics.  
> **Retention over runtime.** Brand over viral moments.  
> **Build a documentary library that compounds in value over time.**

## Key Metrics

| Metric | Target |
|--------|--------|
| Episode Length | 25–40 min |
| Publishing Frequency | 2/month |
| CTR (Click-Through Rate) | 8–12% |
| Avg View Duration | 50–70% |
| Audience Retention | 60%+ |
| Subscriber Conversion | 2–5% |
| Total Watch Time | Maximize |

## Revenue Model

Diversified income streams:

- **AdSense** — 20–40%
- **Sponsorships** (AI, Finance, SaaS) — 30–50%
- **Affiliate Sales** — 5–20%
- **Memberships** — 5–20%
- **Merchandise & Licensing** — 5–15%
- **Streaming Rights** — Variable (high upside)

## Episode Structure

Five-act narrative arc:

1. **Cold Open** — Foreshadow the darkest moment, hook the viewer
2. **The Beginning** — Establish setting, players, motivations, dreams
3. **Fame & Fortune** — Trace the decisions and events that propelled success
4. **Downfall & Struggle** — Deep dive into adversity and turning points
5. **Where They Are Today** — Day-in-the-life contemporary snapshot

## Production Workflow

Research → Story Dev → Outline → Interview Planning → Shoot → Log → Edit → Graphics → Sound → Color → Thumbnail/SEO → Publish → Analytics

**Quality Standards:**
- 4K cinematography
- Lavalier & shotgun audio
- Motivated lighting
- Dynamic b-roll
- Motion graphics & animation
- Professional sound design
- Color grading

## Trend Coaster: 3D Financial Visualization

A signature visual element that transforms financial data into an immersive 3D roller coaster.

**Features:**
- Three.js WebGL rendering
- Slope-aware coloring (green up, red down)
- Multiple camera modes (first-person, orbit, wide)
- HUD readout with index value, phase labels, progress bar
- Fully deterministic and seekable (export-ready)
- 24-second default duration

**Use Cases:**
- Opening sequence for episode net-worth trajectory
- Chapter transitions (boom/bust phases)
- Animated graphics for broadcast/streaming/licensing
- Premium content partner deliverables

## Multi-Platform Strategy

Every episode becomes a compounding library asset:

- **YouTube** — 25–40 min premium episodes + shorts
- **Streaming** — Netflix, Disney+, HBO Max (licensing partnerships)
- **Podcast** — Audio edit with extended interviews
- **Articles** — Written deep-dives on Medium, Substack
- **Educational** — Courses, workshops, financial literacy content
- **Speaking** — Conference circuit, personal brand authority
- **Licensing** — Broadcast TV, educational use, corporate training

## Getting Started

### Development (with Vite)

```bash
npm install
npm run dev
```

Opens http://localhost:5173 with hot module reload.

### Production Build

```bash
npm run build
```

Outputs optimized assets to `dist/`.

### No Build Tools

Simply open `index.html` in a browser — it works standalone with no bundler required (Three.js loads from unpkg).

## Technical Stack

- **HTML5** — Semantic markup
- **CSS3** — Custom properties, grid, flexbox, animations
- **Three.js** — 3D graphics engine (ES module from unpkg)
- **Vanilla JavaScript** — No framework dependencies
- **Vite** — Lightning-fast dev server & build tool (optional)

## Browser Support

Modern browsers with WebGL support:
- Chrome/Edge 90+
- Firefox 88+
- Safari 15+

## Customization

### Trend Coaster Parameters

Edit the attributes in `src/hero-animation.js`:

```javascript
coaster.setAttribute('duration', '24');        // Length in seconds
coaster.setAttribute('upcolor', '#63c295');    // Uptrend color
coaster.setAttribute('downcolor', '#d96b6b');  // Downtrend color
coaster.setAttribute('steady', '0.9');         // Camera steadiness (0–1)
coaster.setAttribute('readout', 'false');      // Hide/show HUD
```

### Financial Data

Replace the `SERIES` array in `src/trend-coaster.js` with real OHLC data:

```javascript
const SERIES = [
  [18, 0], [22, 2], [20, 5], /* ... */
];
```

Each point is `[value, lateralDrift]` representing price movement and trend sideways motion.

## Deploy

### Vercel (Recommended)

```bash
npm i -g vercel
vercel
```

Zero-config deployment with automatic CI/CD.

### Netlify

```bash
npm i -g netlify-cli
netlify deploy --prod --dir=dist
```

### GitHub Pages

```bash
npm run build
git add dist && git commit -m "build"
git push
```

## Next Steps

1. **Validate Niche** — Research audience size, competition, sponsorship rates in Finance/Business documentary space
2. **Pilot Episode** — Produce 1–2 episodes at broadcast quality to establish production pipeline
3. **Channel Setup** — Launch YouTube channel, establish brand identity, build asset library
4. **Sponsorship Outreach** — Target AI, SaaS, Finance platforms for episode partnerships
5. **Analytics Dashboard** — Build tracking for CTR, retention, watch time, subscriber conversion
6. **Licensing Strategy** — Develop broadcast and streaming partnership proposals
7. **Scale Publishing** — Establish consistent 2/month cadence once first episodes perform

## License

MIT — see LICENSE for details.

## Author

Shannon J. Love  
Nocturne Research

---

**Built with Three.js, Vite, and cinematic production standards.**  
_Build a documentary library that compounds in value over time._

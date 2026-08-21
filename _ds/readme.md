# Spent — Design System

Source: `www.SpentTV.com` — a YouTube/web documentary series about the finances of famous people and companies. Working title in the pitch materials is **"$ Net Worth"**; the public-facing brand is **SPENT**.

**Sources read for this system:**
- `uploads/SPENT Pitch Decm copy.pdf` — 15-page pitch deck (show concept, format, sample episode treatments for Nicolas Cage, Kim Basinger, Bill Cosby, Toni Braxton; celebrity-purchase sidebars; Blockbuster corporate case study; a page of one-line "riches/rags" arcs for Elon Musk, Steve Jobs, Burt Reynolds, and ~15 others)
- `uploads/YouTube Web Documentary Series Cheat Sheet.md` — production/monetization playbook for premium YouTube documentaries (audience, format, revenue, KPIs)
- `uploads/scene.splinecode` — a Spline 3D scene named "Spent Logo" (a 3D logo mesh, perspective camera, partly-cloudy HDRI sky, warm/cinematic post-processing) — copied to `assets/3d/`
- `uploads/4k-moving-through-the-abstract-glossy-ice-mountains-on-a-sunset-background-riding-on-roller.mp4` — glossy, warm-toned 3D background footage, copied to `assets/video/`
- `www.spenttv.com` — could not be reached from this environment; not analyzed directly
- `uploads/dollar_bill/Dollar Bill.otf` / `.ttf` and `uploads/Asset/Asset-Regular.ttf` (+ `OFL.txt`) — brand display and body fonts, copied to `assets/fonts/`

**No usable logo file or screenshots of the live site were recoverable** (see Caveats in the final message). Color and component decisions below are original, reasoned from the two visual assets above and the tone of the pitch deck — not copied from an existing brand system. Typography now uses the brand-supplied **Dollar Bill** (display) and **Asset** (body) fonts.

## What is the show
"$ Net Worth" / SPENT chronicles the roller-coaster financial lives of celebrities, inventors, businesspeople, and newsmakers through the lens of their spending — extravagant purchases, the deals and decisions that built and cost fortunes, and the number left at the end.

## Episode format (five acts)
1. **Cold Open** — foreshadows the lowest moment, hooks on what's at stake
2. **The Beginning** — setting, players, motivations
3. **Fame & Fortune** — the deals and events that built the success
4. **Downfall & Disaster** — the setbacks and adversity
5. **Where They Are Today** — present-day footage and the net-worth reveal

## Content fundamentals
- **Voice:** third person, tabloid-adjacent but not juvenile — precise dollar figures used as narrative hooks ("$2.2 million dollar gold bathtub," "$400K in flowers in a month"). Every claim is a specific number, not a vague superlative.
- **Tone:** wry and knowing, never mean-spirited. Sentences often turn on irony ("His $450m bank account barely felt the hit from his purchase of a $50,000 diamond encrusted iPod classic").
- **Structure:** copy is built around a reversal — "riches → rags → riches" arcs are a recurring shorthand throughout the deck (see the additional-stories page: Elon Musk, Steve Jobs, Willie Nelson, etc., each reduced to a chain of ▲Riches / ▼Rags beats).
- **Casing:** sentence case in body copy; names and dollar amounts are the emphasis points, not all-caps shouting. Segment names are title case.
- **No emoji** in the source material.
- **Every episode closes on a number** — the net worth tally is the punchline, styled as data (see NetWorthBadge).
- **Production philosophy** (from the cheat sheet): *story first, emotion over information, people over topics, retention over runtime, brand over viral moments.*

## Visual foundations
- **Palette:** near-black ink surfaces (`--ink-950…700`) with warm paper-white text — a premium, cinema-dark viewing environment (documentary, not daytime-TV). **Gold** (`--gold-300/500/600/700`) is the singular brand accent — money, prestige, the "shine" of the 3D logo scene. A cool **ice-blue** (`--ice-300/400/600`) borrowed from the sunset-mountain footage is used sparingly as a secondary/cool counterpoint. **Gain/loss** greens and reds are a dedicated signal pair — literal stock-ticker colors for the show's up/down financial narrative.
- **Type:** *Dollar Bill* (brand-supplied) for display — episode titles, big dollar figures. *Asset* (brand-supplied) for body copy. *IBM Plex Mono* (Google Fonts substitute — no brand mono was supplied) for anything that is data: dollar amounts, dates, tickers, percentages.
- **Backgrounds:** full-bleed video/3D is the hero treatment (the glossy ice-mountain-sunset footage, the Spline logo scene) — flat color fields are reserved for content surfaces underneath. No hand-drawn illustration, no repeating pattern/texture.
- **Animation:** standard-ease, moderate duration (`--duration-fast/base/slow`, 120–420ms) transitions on interactive states — no bounce, no spring. Cinematic restraint over playful motion.
- **Hover/press states:** buttons lighten toward `--gold-300` on hover (primary) or gain a faint gold tint fill (secondary/ghost); no color inversion, no shrink-on-press — kept subtle so it doesn't compete with video backgrounds.
- **Borders:** hairline only (`--border-subtle` at 8% paper-white, `--border-strong` at 18%) — a thin `--border-gold` for emphasis states. No colored left-border-accent cards.
- **Shadows:** soft, dark, cinematic (`--shadow-card`, `--shadow-elevated`) for surfaces on the dark ground; a warm `--shadow-gold-glow` reserved for money-moment emphasis (e.g. a net-worth reveal).
- **Corner radii:** small-to-moderate (`--radius-sm` 4px, `--radius-md` 8px, `--radius-lg` 14px) plus a pill radius for tags/badges — editorial, not bubbly.
- **Cards:** dark surface (`--surface-card`), hairline border, soft shadow, 14px radius, no colored accent border.
- **Transparency/blur:** used only for the sticky header over video (`--blur-glass`, translucent black) — otherwise surfaces are opaque.
- **Imagery mood:** warm sunset gold/amber against cool glossy ice-blue — cinematic, glossy, high-production 3D rather than photographic grain.

## Iconography
No icon system, icon font, or SVG set was supplied in any source. Emoji do not appear in the deck or cheat sheet. **Do not invent icons** — until real assets are provided, use text/mono-numeral labels (as in `Tag`) instead of icon glyphs. If icons are needed for a build, substitute [Lucide](https://lucide.dev) (thin stroke, matches the restrained editorial tone) and flag it as a substitution.

## Components
Standard set, sized to this brand's needs (no Figma/codebase source was provided, so this is an original, reasoned inventory — not an extracted one):
- **Button** (`components/core/`) — primary/secondary/ghost, 3 sizes
- **Tag** (`components/core/`) — pill label, neutral/gold/gain/loss tones
- **NetWorthBadge** (`components/core/`) — the signature dollar-figure reveal with up/down/flat coloring
- **EpisodeCard** (`components/core/`) — thumbnail card for grids/rails
- **SegmentTimeline** (`components/navigation/`) — clickable five-act episode nav

## UI kit
- `ui_kits/website/` — the SPENT marketing site: homepage (video hero, episode grid) click-through into an episode page (segment nav + net-worth reveal). `index.html` is interactive.

## Index
```
styles.css                     entry point (imports tokens/)
tokens/colors.css               color tokens
tokens/typography.css           font tokens + Google Fonts import
tokens/spacing.css              spacing scale
tokens/effects.css               radii, shadow, motion tokens
tokens/base.css                  html/body resets
guidelines/                      14 foundation specimen cards
components/core/                 Button, Tag, NetWorthBadge, EpisodeCard
components/navigation/           SegmentTimeline
ui_kits/website/                 marketing site click-through
assets/video/                    hero-ice-mountains-sunset.mp4
assets/3d/                       spent-logo-scene.splinecode
SKILL.md                         Claude-Code-portable skill file
thumbnail.html                   project thumbnail
```

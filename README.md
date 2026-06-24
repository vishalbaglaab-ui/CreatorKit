# CreatorKit.Link — The Single-Link Influencer Pitch Deck

One shareable link (`creatorkit.link/<slug>`) that works as a living media kit / pitch deck.
Two surfaces share **one data model**: a read-only **Public Share Link** and an authenticated
**Creator Workspace (Admin)**. Admin edits publish to the public page instantly.

## Stack
- **React 18 + TypeScript + Vite**
- **Tailwind CSS v4** (theming via CSS custom properties)
- **lucide-react** icons
- Client-only — the entire profile is one object persisted to `localStorage`. No backend.

## Run
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check + production bundle
```

## Architecture
| File | Role |
|------|------|
| `src/types.ts` | The single `CreatorProfile` data model (bio, socials, demographics, rate card, campaigns, featured, media kit, contact, appearance, proposals, analytics, benchmarks, sponsors). |
| `src/seed.ts` | Default seed profile (`SEED_PROFILE`). |
| `src/store.tsx` | `StoreProvider` / `useStore()` — state + localStorage persistence, `reset()` reseeds, plus list mutators. |
| `src/lib.ts` | Formatters (`compact`, `money`, `duration`, `relativeTime`) and option lists for selectors. |
| `src/platforms.tsx` | Per-platform icon/colour metadata. |
| `src/ui.tsx` | Design-system primitives (Card, Button, Badge, Field, Input, Select, Accordion, Bar, …). |
| `src/App.tsx` | Top nav: workspace/public toggle, copy-link, user menu, reset defaults. |
| `src/views/PublicView.tsx` | Public hero + 4-section nav + footer; applies dynamic palette/font/layout. |
| `src/public/*` | The 4 public sections (Bio & Audience, Rate Card & Collabs, Featured & Media Kit, Pitch form). |
| `src/views/AdminView.tsx` | 3-tab admin shell. |
| `src/admin/*` | Analytics & Inbox, 6-section Profile Editor, Market Insights & Outreach. |

## Theming
`appearance.palette` (Modern Slate / Sunset Warmth / Emerald Forest / Ocean Breeze / Royal Orchid),
`appearance.font` (Inter / Georgia / Outfit / JetBrains Mono), and `appearance.layout`
(Classic Tabbed / Modern Bento / Asymmetric Split) are set in the editor and drive the public page
live via `data-palette` / `data-font` attributes and the `--ck-*` CSS variables in `src/index.css`.
The admin chrome stays on a neutral slate theme regardless of the creator's public palette.

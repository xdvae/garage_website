# Military Car Service: website

A redesign of [militarycarservice.com](https://www.militarycarservice.com), built with Next.js 15 (App Router) and TypeScript.

## Pages

| Route | What it is |
|---|---|
| `/` | Landing page: hero bento, truck colour switcher, services bento, how it works, sell-your-car offer, reviews, owner, visit |
| `/services` | All six services and an FAQ |
| `/sell` | Three-step "we buy your car" form |
| `/reviews` | Review grid (sample cards; swap in real Google reviews) |
| `/about` | Dom's story and timeline |
| `/contact` | Contact form, contact cards, map |
| `/book` | Booking flow: calendar, service, time, summary |
| `/admin` | Workshop dashboard prototype (demo data, not indexed) |

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

Deploy: import the repo on Vercel, or run `npx vercel`.

## Structure

- `src/app/layout.tsx`: fonts, nav, site-wide interactions
- `src/app/(site)/…`: public pages (share the footer)
- `src/app/admin`: dashboard (no footer)
- `src/components`: `Nav`, `Footer`, `ColourSwitcher`, `BookingWidget`, `Kanban`, `Interactions` (spotlight, toggles, wizard, toasts, reveal on scroll)
- `src/lib/data.ts`: business details, sample reviews, demo admin data
- `prototype/index.html`: the original single-file prototype

## Before launch

- Photos are Unsplash stand-ins; replace with the shop's own.
- Review cards and admin figures are samples.
- Forms show a "prototype" toast and send nothing yet; booking links to the shop's eTermin page.

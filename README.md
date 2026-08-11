# Sindhuja Rao - Portfolio

A portfolio site for **Sindhuja Rao**, Quality Engineer (CSQA), specializing in
verification & validation (V&V) for pharmaceutical and medical-device products.

## Design concept

The site is themed as a **controlled quality document / certificate of analysis** -
the kind of document Sindhuja works with every day. It is a deliberate move away from
the generic "AI portfolio" look:

- Editorial paper-and-ink palette (no dark-mode neon, no purple/blue SaaS gradient).
- Distinctive type: **Fraunces** (display serif), **Hanken Grotesk** (body), **IBM Plex Mono** (labels) - no Inter/Geist.
- Document masthead with a table-of-contents index instead of a standard SaaS navbar.
- Asymmetric editorial hero with a personnel ID card and an animated QC approval stamp.
- Skills shown as a real **competency matrix** (not invented percentage bars).
- Experience presented as an **experience record log**, contact as a **sign-off** block.

## Stack

- [Next.js 16](https://nextjs.org/) (App Router) + TypeScript
- [Tailwind CSS](https://tailwindcss.com/)
- Deployed on [Vercel](https://vercel.com/)

## Develop

```bash
npm install
npm run dev      # http://localhost:3000
```

## Build

```bash
npm run build
npm run start
```

## Deploy

```bash
vercel --prod
```

## Click tracking

The site can record where visitors click - both **where on the page** (which
section, which element, the exact position) and **where in the world** (country /
region / city, plus the referrer that sent them). The report lives at
[`/insights`](app/insights/page.tsx).

### Turning it on

Tracking is off by default. Set these in `.env.local` (see [`.env.example`](.env.example))
or in the Vercel project settings, then redeploy:

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_CLICK_TRACKING` | `on` enables tracking. Anything else leaves it off. |
| `NEXT_PUBLIC_CLICK_TRACKING_SAMPLE` | Fraction of visitors recorded, `0`-`1`. Default `1`. |
| `CLICK_TRACKING_KEY` | Key required to open `/insights` in production. |
| `CLICK_TRACKING_MAX` | Clicks retained, default `5000`. |
| `CLICK_TRACKING_FILE` | Optional JSON file to persist clicks to (needs a writable disk). |

Then open `https://<site>/insights?key=<CLICK_TRACKING_KEY>`.

### What the report shows

- **Click map** - every click plotted at its position in the document, so the
  page reads top (masthead) to bottom (sign-off), with a per-tenth depth scale.
- **Section of the page** - masthead / top / scope / matrix / record / signoff / footer.
- **What was clicked**, and where clicked links lead (resume downloads, mailto, LinkedIn).
- **Where they came from** - coarse geography and referrer.
- **Device** - phone / tablet / desktop, from the viewport at click time.

Raw records are available as JSON at `/api/track/clicks?key=…` (and
`DELETE` on the same URL clears them).

### What is and isn't collected

Collected: click position, the clicked element and its label, the page path, the
viewport size, the referrer host, and the country/region/city the CDN edge
reports. Not collected: IP addresses, cookies, typed input, or any cross-site
identifier. The session id is random and lives only as long as the browser tab.

Tracking is skipped for visitors sending Do Not Track or Global Privacy Control,
and the footer carries a control that lets anyone switch it off for their own
browser ([`components/TrackingSetting.tsx`](components/TrackingSetting.tsx)).

### Storage

Clicks are held in a bounded in-memory buffer on the server. On a long-running
host that is the whole site. On Vercel's serverless functions each instance keeps
its own buffer and loses it when recycled, so `/insights` shows a recent, partial
picture rather than a durable log - set `CLICK_TRACKING_FILE` on a host with a
disk, or swap `recordClicks`/`readClicks` in
[`lib/tracking/store.ts`](lib/tracking/store.ts) for Vercel KV, Redis, or Postgres.

## Content

All profile content lives in [`lib/profile.ts`](lib/profile.ts). The downloadable resume
is [`public/resume.pdf`](public/resume.pdf) and the photo is
[`public/sindhuja.jpg`](public/sindhuja.jpg) - swap either file to update the site.

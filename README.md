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

## Content

All profile content lives in [`lib/profile.ts`](lib/profile.ts). The downloadable resume
is [`public/resume.pdf`](public/resume.pdf) and the photo is
[`public/sindhuja.jpg`](public/sindhuja.jpg) - swap either file to update the site.

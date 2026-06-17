# Sindhuja Rao — Portfolio

A QA-themed portfolio site for **Sindhuja Rao**, Quality Engineer (CSQA), specializing in
verification & validation (V&V) for pharma and medical devices. The site signals that she is
seeking **full-time roles with H1B sponsorship** and is **open to relocating anywhere in the US**.

The design uses a "test-runner / coverage dashboard" theme that is unique and directly relevant
to a quality engineering audience.

## Stack

- [Next.js 15](https://nextjs.org/) (App Router) + TypeScript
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
vercel           # preview
vercel --prod    # production
```

## Content

All profile content lives in [`lib/profile.ts`](lib/profile.ts) — edit there to update the
summary, skills, experience, and contact details. The downloadable resume is at
[`public/resume.pdf`](public/resume.pdf).

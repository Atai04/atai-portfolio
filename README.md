# Atai Beisheev — Portfolio

Personal portfolio website built with Next.js 14 (App Router), TypeScript, and Tailwind CSS.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Build

```bash
npm run build
npm run start
```

## Deploy

The easiest option is [Vercel](https://vercel.com):

1. Push this project to a GitHub repository
2. Import the repository at vercel.com/new
3. Vercel auto-detects Next.js — no config needed
4. Deploy

## Structure

- `app/` — pages, layout, global styles
- `components/` — page sections (Hero, Skills, Projects, Experience, Contact)
- `lib/data.ts` — all site content (profile, skills, projects, experience) in one place — edit this file to update the site

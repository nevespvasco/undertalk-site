# Undertalk website

Promotional site for **Undertalk** (the local-first AI meeting notepad, formerly WhisperBrain).
Private repository. Static site built with [Astro](https://astro.build), deployed on Vercel.

The full plan (name, colours, pages, copy, SEO, roadmap) lives in the plan doc:
https://claude.ai/artifact/2uhfzfyokSBssYhFRKnVX1

## Commands

| Command           | What it does                         |
| ----------------- | ------------------------------------ |
| `npm install`     | Install dependencies                 |
| `npm run dev`     | Dev server at `localhost:4321`       |
| `npm run build`   | Build the static site into `./dist/` |
| `npm run preview` | Preview the build locally            |

## Where things are

- `src/styles/tokens.css`: colour, font and spacing tokens (light and dark)
- `src/layouts/Base.astro`: page shell, meta tags, header and footer
- `src/pages/index.astro`: homepage
- `src/lib/links.ts`: download and GitHub links (still point at the WhisperBrain repo until the app is renamed)

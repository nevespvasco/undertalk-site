# Undertalk website

The marketing site for **Undertalk**, the private AI notepad for meetings (formerly WhisperBrain).
It records your calls, knows who said what, and turns them into notes, decisions and to-dos, all on your own computer.

- Live: https://undertalk.vercel.app (moves to undertalk.app once the domain is set up)
- Open source under the [MIT license](LICENSE); the Undertalk name and logo are not covered by it. A push to `main` deploys to Vercel automatically.

## The brand in one minute

- **Look:** silver ground, near-black type, black pill buttons, lots of space.
- **One colour:** the app's violet, used only as the light of a voice (the listening ring, live states, focus).
- **Logo:** two nested sound arcs that form a "U" around a violet point, next to the `undertalk` wordmark.
- **Type:** Mona Sans for everything, Geist Mono for timestamps.
- **Voice:** short, calm and honest. Say what people can do, not how it is built. No invented numbers, logos or testimonials.

The full design system is in [DESIGN.md](DESIGN.md); product facts and what the site may claim are in [PRODUCT.md](PRODUCT.md).

## Pages

| Page | What it is for |
| --- | --- |
| `/` | The pitch: a live call turning into notes, then the features, privacy, FAQ |
| `/features` | Everything the app does, one line each |
| `/privacy` | What stays on the computer and what leaves |
| `/download` | Installers for Linux, macOS and Windows, read from the latest GitHub release |
| `/changelog` | Release notes from GitHub |
| `/legal` | Licence and site privacy |
| `/llms.txt` | An index of the app's docs for AI agents ([llmstxt.org](https://llmstxt.org)), linking the Markdown in the app repository at the latest release |

## Run it

```bash
npm install
npm run dev
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Local site at `localhost:4321` |
| `npm run build` | Build the static site into `dist/` |
| `npm run preview` | Serve the build locally |
| `npm test` | Unit tests |
| `npm run check` | Type check |

## How changes land

`main` takes changes only through a pull request: the `test` check (tests, type check and build, in `.github/workflows/ci.yml`) must pass and every review conversation must be resolved; force-pushing and deleting `main` are blocked. Fill in `.github/pull_request_template.md`. Dependabot proposes npm and GitHub Actions updates weekly.

## Where to change things

- **Words:** each page in `src/pages/`; the sample call and the FAQ in `src/lib/site.ts`.
- **Colours, type, spacing:** `src/styles/tokens.css`.
- **Hero animation:** `src/components/Hero.astro`.
- **Logo:** `src/components/Logo.astro` and `public/favicon.svg`.
- **Links to the app repository:** `src/lib/links.ts` (`nevespvasco/Undertalk`).
- **Docs listed for AI agents:** `src/lib/llms.ts` (served as `/llms.txt`). It only links; when a doc is added to or renamed in the app, change the list there.
- **Share image:** `public/og.png`, made from `src/pages/og-card.astro`.
- **Site address:** set `SITE_URL` in Vercel when the domain changes; canonical links, the sitemap and `robots.txt` follow it.

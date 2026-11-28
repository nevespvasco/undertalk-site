---
version: 1
slug: "src-pages-index-astro"
primary_target: "src/pages/index.astro"
related_targets: ["src/pages/features.astro","src/pages/privacy.astro","src/pages/download.astro","src/pages/changelog.astro","src/pages/legal.astro"]
---

# Surface: undertalk.app homepage (and the marketing pages that share it)

Mode: Persuade.
Audience: confidentiality-bound professionals (consultants, legal, health, HR) deciding whether the app is safe to install; secondary developers/Linux users, bot-haters, Discord teams.
Action: Download (GitHub release). Secondary: read Privacy, view source on GitHub.
Proof: product facts only, each linked to where it can be checked (README, docs, code). No testimonials, counts or logos exist.
Constraints: palette pinned to the app's tokens (PRODUCT.md); Linux, macOS, Windows presented as equal; no claims of encryption at rest or compliance certification; dictation history not shipped.

## Direction contract

THESIS: The page is one long stenotype tape: speech goes in as strokes and comes out as named sentences, all on paper that never leaves the room. It refuses the category default of a dark hero with a floating app screenshot and a grid of equal feature cards.

OWN-WORLD: Paper tape white (#ffffff) folded on the app's lavender ground (#f4f3fa), creases as hairlines (#dedbee), no shadows or gradients, depth only from stacked flat plates. Strokes print in the app violet (#6450cb) on a fixed 23-column steno key grid (# S T K P W H R A O * E U F R P B L G T S D Z) in a mono face; speaker names carry the app's speaker colours; claims the app never makes are stamped VOID in the danger red (#c92a30). Section labels are the literal job, set in caps (INPUT, NAMES, NOTES, ASK, OUTPUT). Display Schibsted Grotesk, text Atkinson Hyperlegible Next, tape Martian Mono. Dark theme maps to the app's dark tokens.

STORY: The visitor sees their call being written down with names, understands that both sides are captured locally, learns what leaves (only text, only to the AI they choose, nothing with a local model) and what is void (upload, account, bot, tracking), checks a claim against its source, and downloads.

FIRST VIEWPORT: A full-width paper tape crosses the screen under the header. Its first fold carries the H1 "Private meeting notes that never leave your computer.", one line of subcopy and the Download key with "Free · MIT · Linux, macOS, Windows" under it. The next folds print a sample call live: key-letter header row, violet strokes appearing row by row on one shared clock with a running timecode, each stroke group resolving into a sentence tagged with a coloured speaker name (Ana, Ben, You). Download stays in the header at every scroll position.

FORM: The Steno Tape, position 6 on my ordered grounded list (assigned by the roll), seed:65172bfc47b9ad0b. Raises kept: every claim stitched to its proof; facts pinned with leader lines; the steno key grid as the only column system; select a speaker to isolate their lines; the tape as the single reading path; what never happens stamped VOID.

Signature interaction: speaker chips in the NAMES section isolate one person's lines (others dim) and show their talk time. Motion grammar: mechanical steps (stroke rows print, timecode ticks, stamps press once), never drift or parallax; everything settles to a static final state under prefers-reduced-motion.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## Open decisions
- Transcription languages to list in the FAQ.
- Final domain (undertalk.app not bought).

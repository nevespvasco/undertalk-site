---
name: Undertalk
description: Private meeting notes that never leave your computer; a silver-white page where the only colour is the violet glow of a voice being heard.
colors:
  accent: "#6450cb"
  accent-2: "#8a7af0"
  accent-3: "#b3a8ff"
  accent-ink: "#ffffff"
  accent-soft: "#efecff"
  accent-line: "#d9d2ff"
  bg: "#f5f5f7"
  surface: "#ffffff"
  panel: "#efeff2"
  line: "#e4e4e9"
  line-2: "#d4d4db"
  ink: "#0c0c10"
  ink-2: "#3a3a44"
  muted: "#62626e"
  ink-hover: "#26262e"
  night-surface: "#15151b"
  night-panel: "#1c1c23"
  night-line: "#26262f"
  night-ink: "#f4f4f6"
  night-ink-2: "#c7c7d1"
  night-muted: "#8f8f9c"
  night-choice: "#c9c1ff"
  ok: "#15803d"
  void: "#c92a30"
  mark: "#fff0a8"
  spk-1: "#7c5cff"
  spk-2: "#ef6f6c"
  spk-3: "#f59e0b"
  spk-4: "#10b981"
  spk-5: "#3b82f6"
  spk-1-ink: "#5b3fe0"
  spk-2-ink: "#c2413e"
  spk-3-ink: "#a35f00"
  spk-4-ink: "#0b7a55"
  spk-5-ink: "#1f5fd1"
typography:
  display:
    fontFamily: "Mona Sans Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.6rem, 5.4vw, 4.6rem)"
    fontWeight: 560
    lineHeight: 1.04
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Mona Sans Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.1rem, 4vw, 3.4rem)"
    fontWeight: 560
    lineHeight: 1.04
    letterSpacing: "-0.035em"
  title:
    fontFamily: "Mona Sans Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "-0.02em"
  lede:
    fontFamily: "Mona Sans Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.1rem, 1.5vw, 1.25rem)"
    fontWeight: 400
    lineHeight: 1.6
  body:
    fontFamily: "Mona Sans Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Mona Sans Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.9rem"
    fontWeight: 600
    lineHeight: 1.4
  mono:
    fontFamily: "Geist Mono Variable, ui-monospace, monospace"
    fontSize: "0.74rem"
    fontWeight: 400
    lineHeight: 1.4
  wordmark:
    fontFamily: "Mona Sans Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.28rem"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "-0.04em"
    fontVariation: "'wdth' 105"
rounded:
  xs: "6px"
  sm: "10px"
  md: "16px"
  lg: "24px"
  xl: "32px"
  pill: "999px"
spacing:
  gutter: "20px"
  max: "1200px"
  header-h: "76px"
  section: "clamp(56px, 8vw, 104px)"
  frame-pad: "clamp(20px, 2.6vw, 30px)"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.surface}"
    rounded: "{rounded.pill}"
    padding: "0 22px"
    height: "48px"
  button-primary-hover:
    backgroundColor: "{colors.ink-hover}"
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "0 22px"
    height: "48px"
  button-compact:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.surface}"
    rounded: "{rounded.pill}"
    padding: "0 18px"
    height: "40px"
  nav-pill:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.pill}"
    padding: "8px 8px 8px 20px"
    height: "56px"
  nav-link-active:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "8px 14px"
  product-frame:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.lg}"
    padding: "{spacing.frame-pad}"
  transcript-line:
    backgroundColor: "{colors.bg}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "10px 12px"
  live-action-item:
    backgroundColor: "{colors.accent-soft}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "12px 14px"
  chip-speaker:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "0 14px"
    height: "40px"
  chip-state-stays:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "5px 12px"
  chip-state-choice:
    backgroundColor: "{colors.accent-soft}"
    textColor: "{colors.accent}"
    rounded: "{rounded.pill}"
    padding: "5px 12px"
  tag-pill:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "12px 22px"
  card-soft:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.xl}"
    padding: "clamp(28px, 5vw, 64px)"
  dark-band:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.night-ink}"
    rounded: "{rounded.xl}"
---

# Design System: Undertalk

## Overview

**Creative North Star: "The Listening Room"**

Quiet, expensive software for private conversations. The page is a cool silver-white room: white surfaces on a silver ground, near-black type, black pill buttons, soft hairlines. Nothing in it is coloured except the voice. The app's violet appears only as light: the glow of a voice orb that is listening, the item it just wrote down, the focus ring under the visitor's hand, and the one place where the visitor makes a choice. Everything the orb hears lands in calm white product frames as named, sendable notes, with the app's speaker colours marking who said what.

Density is low and the whitespace is generous. Display type is a medium-weight, tightly tracked grotesk (Mona Sans), never bold, never shouting; timestamps and keyboard hints are set in Geist Mono. The hero is drawn on a visible hairline construction frame with small nodes where lines cross, the one architectural gesture the world allows. Depth is soft and ambient: frames float on a hairline ring plus a long, faint shadow. One dark band (privacy) inverts the room to near-black for the section where trust is decided.

The world rejects the noisy AI-SaaS page: no gradient washes across sections, no logo walls, no invented metrics, no stock faces.

**Key Characteristics:**
- Silver ground, white frames, near-black ink, black pill as the one main action.
- Violet only as light: voice orb, live action item, close-card mini orb, focus, the "Your choice" chip, the point in the logo.
- Speaker colours mark names in transcripts and nowhere else.
- Medium-weight tight grotesk display; mono only for time and keys.
- Hairline construction frame in the hero; frames ringed by a 1px hairline instead of a border.
- Slow motion: breathing glow, turning ring, waveform bars, lines easing in; static under reduced motion.

## Colors

A monochrome silver-and-ink palette with one luminous violet reserved for the voice, plus the app's five speaker colours for names.

### Primary
- **Voice Violet** (accent): the live voice. The orb's ring and glow, the "Listening" label inside the orb, the action-item checkbox stroke, the focus outline, caret colour, the "Your choice" state chip, the dot in the logo mark.
- **Glow Violet** (accent-2) and **Halo Lilac** (accent-3): only inside the orb's conic ring and radial halo, the close-card mini orb and its soft top bloom, and as the underline colour of prose links.
- **Live Wash** (accent-soft) with **Live Hairline** (accent-line): the fill and 1px edge of the action item the orb just produced; accent-line is also the text selection colour.

### Neutral
- **Silver Ground** (bg): the page background and the fill of transcript lines inside a frame.
- **White Surface** (surface): every product frame, card, pill and the footer.
- **Soft Panel** (panel): active nav link, menu hover, the "stays on your computer" chip, inline code, the giant footer wordmark (set in panel so it reads as a watermark).
- **Hairline** (line) and **Hairline Strong** (line-2): construction lines, frame rings, table rules, secondary button border and node rings.
- **Ink** (ink): headings, body text, the black pill button, checklist bullets, the dark band background, waveform bars.
- **Ink Soft** (ink-2) and **Muted** (muted): ledes and supporting copy; captions, timestamps, nav links at rest.
- **Night set** (night-surface, night-panel, night-line, night-ink, night-ink-2, night-muted, night-choice): the privacy dark band re-maps the neutral tokens to these values locally so the same components render inverted; night-choice is the violet chip text on dark.

### Speaker and status
- **Speaker colours** (spk-1 to spk-5) are the dot beside each name and the bar segments of who-spoke-when; the **-ink** variants are the name text, darkened for AA on white.
- **Recording Red** (void): the 7px recording dot in a live frame only.
- **Highlighter** (mark): the background of a transcript line reached by a citation link.

### Named Rules
**The Voice Rule.** Violet is light, not paint. It appears only where the voice is heard or the visitor acts: the orb, the live action item, the close-card mini orb, focus, the one choice chip, the logo point. Privacy states, buttons, cards, headings and decorative fills stay monochrome.

**The Names Rule.** Speaker colours mark people and nothing else. Never use a speaker colour as a section accent or icon fill.

## Typography

**Display Font:** Mona Sans Variable (with ui-sans-serif, system-ui)
**Body Font:** Mona Sans Variable
**Label/Mono Font:** Geist Mono Variable (with ui-monospace)

**Character:** One grotesk carries everything, at a medium 560 weight with tight negative tracking for headings, so the page feels engineered and calm rather than loud. Mono is a quiet instrument voice for timestamps, durations and keyboard hints.

### Hierarchy
- **Display** (560, clamp(2.6rem, 5.4vw, 4.6rem), 1.04): page H1; hero H1 capped at 12ch. Page heads use clamp(2.4rem, 5vw, 4rem) at 18ch.
- **Headline** (560, clamp(2.1rem, 4vw, 3.4rem), 1.04): section H2s, balanced wrap. The close card scales to clamp(2.3rem, 5vw, 4rem) at 14ch.
- **Title** (600, 1.25rem, 1.25, -0.02em): H3s in step cards, FAQ questions, frame titles.
- **Lede** (400, clamp(1.1rem, 1.5vw, 1.25rem), 1.6): the one sentence under a heading, ink-2, 44ch.
- **Body** (400, 1.0625rem, 1.6): running copy; reading pages cap at 68ch.
- **Label** (600, about 0.9rem): speaker names, chips, owners; nav links at 500.
- **Mono** (400, 0.72 to 0.75rem): timestamps, recording time, due dates, keyboard caps.
- **Wordmark** (600, 1.28rem, -0.04em, width 105%): lowercase "undertalk" beside the mark; the footer sets it at clamp(4rem, 19vw, 16.5rem), -0.06em, cropped by the page foot.

### Named Rules
**The Medium Voice Rule.** Headings sit at 560 with -0.035em tracking. Never set display type bold or uppercase; weight comes from size and tightness.

**The Instrument Rule.** Mono is only for machine facts: time, duration, dates, keys. Never for headings or labels.

## Layout

A centred container (max 1200px, 20px gutter) with sections spaced by clamp(56px, 8vw, 104px). The hero is two equal columns: copy left, stage right, where the voice orb (220px) overlaps the top-left of a 480px product frame. Feature sections alternate 5:7 and 7:5 columns, the demo sitting on a 32px-radius silver stage. "How it works" is three equal soft cards; the FAQ is a 5:7 split with a sticky heading. Section heads are centred, 760px wide, with a 54ch intro.

Responsive: below 980px the hero stacks and the middle construction line drops; below 900px feature, step, open-source and FAQ grids collapse to one column; below 860px the nav collapses into a round menu button; below 560px the hero reorders so the orb and frame follow the headline and buttons in the first screen, the orb shrinks to 118px and its label hides. The header is sticky, a floating pill inset 12px from the top.

**The Construction Frame Rule.** The hero is drawn on hairlines: a top and bottom rule plus three verticals (left, centre, right) that overshoot by 28px, each carrying a 7px white node ringed in line-2 near its ends. It belongs to the hero; other sections use whitespace, not grid lines.

## Elevation & Depth

Soft and ambient. Frames are separated from the silver ground by a 1px hairline ring drawn as a spread shadow (`0 0 0 1px` line) rather than a border, plus, for product frames, a long faint shadow. Shadows lift slightly on hover (buttons rise 1px, step cards 3px, tag pills 2px). The orb carries the only coloured depth: a blurred violet halo and a violet-tinted drop under its white core.

### Shadow Vocabulary
- **Rest** (`--shadow-1`: two layers, 4% ink): buttons and the nav pill at rest, tag pills on hover.
- **Lift** (`--shadow-2`: two layers, 4% and 8% ink, 48px blur): product frames, the ask answer, the terminal card, the menu dropdown, buttons on hover.
- **Ring** (`0 0 0 1px var(--line)`): every white surface on the silver ground.
- **Voice Glow** (`0 10px 30px rgb(100 80 203 / 0.25)`; mini orb `0 10px 40px` at 0.35): the orb cores only.

### Named Rules
**The Hairline Ring Rule.** White surfaces are outlined by a 1px line-coloured ring, never a heavy border and never a shadow alone.

## Shapes

Soft, generous rounding, scaling with the size of the object: 6px for code and focus outlines, 10px for transcript lines and rows inside frames, 16px for menus and vignettes, 24px for product frames and step cards, 32px for stages, the dark band and full-width cards. Every button, chip, nav link and tag is a full pill. The voice is a circle: orb, mini orb, speaker dots, nodes, the FAQ sign. Checkboxes are 5px squares; speaker swatches in the filter chips are 2px squares. The mark is two nested U-shaped sound arcs in ink around a violet point.

## Components

### Buttons
Black pill for the one main action, white pill for everything else.
- **Shape:** full pill (999px), 48px tall, 22px side padding, 600 weight at 0.98rem, 18px authored icon.
- **Primary:** ink fill, white text; hover darkens to ink-hover.
- **Secondary:** white surface, ink text, 1px line-2 border; hover darkens the border to ink-2.
- **Hover / Active:** rise 1px and move from Rest to Lift shadow over 200ms ease-out; active returns to rest.
- **Compact:** 40px, 18px padding, no shadow, used in the nav for Download.
- **Proof link:** a claim linked to its evidence: ink-2 text, a north-east arrow that nudges up-right on hover.

### Chips
- **Speaker filter:** white pill with line border and a 2px-square speaker swatch; pressed takes the speaker's ink colour, its border, and a 12% tint of the dot. "Everyone" pressed is a black pill.
- **State:** small pills with a currentColor dot. "Stays" is panel on ink; "Your choice" is the only hued chip, accent-soft on accent (night-choice on a violet wash in the dark band). "Never" items are white pills with a panel circle holding an ink-2 cross.
- **Tool pills:** typeset names on white pills, no logos.

### Cards / Containers
- **Corner Style:** 24px for product frames and step cards, 32px for stages and full-width cards.
- **Background:** white surface on silver ground; inner rows on silver ground.
- **Shadow Strategy:** hairline ring at rest, Lift for product frames (see Elevation & Depth).
- **Internal Padding:** clamp(20px, 2.6vw, 30px) for frames; clamp(28px, 5vw, 64px) for wide cards.
- **Dark band:** near-black 32px card inset by the gutter, re-mapping neutral tokens to the night set, with a faint white top glow.

### Navigation
A floating white pill (78% white, saturate and 18px backdrop blur, hairline ring, Rest shadow), max 1120px, three columns: logo left, links centred, compact Download pill right. Links are ink-2 500 pills that take a panel fill on hover and when current. Mobile: a 40px round panel button opens a 16px-radius white menu.

### Voice Orb (signature)
A 220px circle: a blurred radial violet halo that breathes (4.2s), a conic violet ring that turns (14s), and a white radial core holding an ink waveform of 3px bars that animate only while listening, with a small violet "Listening" label. Transcript lines appear in the frame on the same clock; the frame ends in the live action item. All motion stops under reduced motion. The close card reprises it as a 72px mini orb under a soft lilac bloom.

### Transcript Line
Silver row (10px radius, 10px 12px padding) with a speaker dot and name in speaker ink, a mono timestamp, and the text in ink. Lines enter by fading up 8px from a 4px blur over 600ms.

### Live Action Item
The one produced item, in accent-soft with a 1px accent-line edge, a 16px violet-stroked checkbox, bold text and the owner in ink-2.

### FAQ
Hairline-ruled disclosure rows; a 32px white ringed circle whose plus rotates to minus; content height animates open when motion is allowed.

## Do's and Don'ts

### Do:
- **Do** keep every surface white or silver and every action black; let violet appear only where the voice is heard or the visitor chooses.
- **Do** outline white surfaces with the 1px hairline ring and lift product frames with `--shadow-2`.
- **Do** set headings in Mona Sans at 560 with -0.035em tracking, and machine facts in Geist Mono.
- **Do** mark speakers with the app's speaker colours, using the -ink variants for name text on white.
- **Do** use full pills for buttons, chips and nav links, and 24px or 32px radii for frames and stages.
- **Do** draw icons on the 24px authored grid (1.75 stroke, round caps).
- **Do** freeze the orb, ring, waveform, level bars and reveals under reduced motion.

### Don't:
- **Don't** use violet on privacy states, headings, buttons, card fills, section backgrounds or decorative bars.
- **Don't** wash sections in colour gradients; the only colour gradients are the orb's own light.
- **Don't** show logo walls, testimonials, user counts or invented metrics; tools are typeset pills.
- **Don't** set display type bold or uppercase, or put small labels above headings.
- **Don't** use speaker colours for anything other than people.
- **Don't** extend the construction-line grid beyond the hero.

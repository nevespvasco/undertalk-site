---
name: Undertalk
description: Private meeting notes that never leave your computer, printed as one stenotype tape.
colors:
  violet: "#6450cb"
  violet-2: "#8a7af0"
  violet-ink: "#ffffff"
  violet-soft: "#efecff"
  violet-line: "#d9d2ff"
  ground: "#f4f3fa"
  ground-2: "#eceaf7"
  paper: "#ffffff"
  paper-fold: "#f7f6fc"
  crease: "#dedbee"
  rule: "#e9e7f3"
  ink: "#1c1a29"
  ink-2: "#3d3a52"
  muted: "#625f79"
  ok: "#15803d"
  void: "#c92a30"
  void-soft: "#fdecec"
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
    fontFamily: "Schibsted Grotesk Variable, Arial Narrow, sans-serif"
    fontSize: "clamp(2.5rem, 5.6vw, 4.75rem)"
    fontWeight: 760
    lineHeight: 1.04
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Schibsted Grotesk Variable, Arial Narrow, sans-serif"
    fontSize: "clamp(2rem, 4.2vw, 3.4rem)"
    fontWeight: 760
    lineHeight: 1.04
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Schibsted Grotesk Variable, Arial Narrow, sans-serif"
    fontSize: "1.3rem"
    fontWeight: 760
    lineHeight: 1.2
    letterSpacing: "-0.015em"
  body:
    fontFamily: "Atkinson Hyperlegible Next Variable, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  lede:
    fontFamily: "Atkinson Hyperlegible Next Variable, system-ui, sans-serif"
    fontSize: "clamp(1.1rem, 1.5vw, 1.3rem)"
    fontWeight: 400
    lineHeight: 1.6
  tape:
    fontFamily: "Martian Mono Variable, ui-monospace, monospace"
    fontSize: "10.5px"
    fontWeight: 400
    lineHeight: 18px
    fontVariation: "'wdth' 75"
  label:
    fontFamily: "Martian Mono Variable, ui-monospace, monospace"
    fontSize: "0.72rem"
    fontWeight: 400
    fontVariation: "'wdth' 85"
rounded:
  tick: "3px"
  stamp: "4px"
  sm: "8px"
  md: "12px"
  pill: "999px"
spacing:
  gutter: "20px"
  header: "64px"
  spine: "150px"
  spine-narrow: "14px"
  max: "1200px"
  tape-max: "1360px"
  measure: "68ch"
  cell: "11px"
components:
  key-main:
    backgroundColor: "{colors.violet}"
    textColor: "{colors.violet-ink}"
    typography: "{typography.title}"
    rounded: "{rounded.sm}"
    padding: "0 22px"
    height: "48px"
  key:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.title}"
    rounded: "{rounded.sm}"
    padding: "0 22px"
    height: "48px"
  key-hover:
    backgroundColor: "{colors.paper-fold}"
  key-compact:
    rounded: "{rounded.sm}"
    padding: "0 16px"
    height: "42px"
  plate:
    backgroundColor: "{colors.paper}"
    rounded: "{rounded.md}"
    padding: "20px 22px"
  chip:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "0 14px"
    height: "40px"
  chip-pressed-all:
    backgroundColor: "{colors.violet-soft}"
    textColor: "{colors.violet}"
    rounded: "{rounded.pill}"
  state-stays:
    textColor: "{colors.ok}"
    rounded: "{rounded.pill}"
    padding: "4px 10px"
  state-choice:
    backgroundColor: "{colors.violet-soft}"
    textColor: "{colors.violet}"
    rounded: "{rounded.pill}"
    padding: "4px 10px"
  stamp-void:
    textColor: "{colors.void}"
    rounded: "{rounded.stamp}"
    padding: "1px 8px"
  nav-link:
    textColor: "{colors.ink-2}"
    rounded: "{rounded.sm}"
    padding: "8px 12px"
  nav-link-current:
    backgroundColor: "{colors.violet-soft}"
    textColor: "{colors.violet}"
    rounded: "{rounded.sm}"
    padding: "8px 12px"
---

# Design System: Undertalk

## Overview

**Creative North Star: "The Steno Tape"**

The site is one long stenotype tape. Speech goes in as strokes and comes out as named sentences, all on white paper folded over the app's lavender ground. The hero is a full-width strip of paper under the header, split into two folds (the offer, and a sample call printing live). Below it, the strip keeps running down the left edge of the page as a narrow spine, printing each section's heading as violet strokes on the 23-key steno grid, and is cut with a zigzag edge after the closing fold. Every section is a fold of that tape: a hairline crease on top, copy on the left, a working demo on the right.

The material is flat paper and ink. Depth comes only from stacked flat plates and hairline creases, never from shadow or colour fades. Colour is the app's own palette, pinned by the product owner: one violet that carries every stroke and the one main action, the app's speaker colours for names, a red reserved for what the product never does. Motion is mechanical: rows print, a timecode ticks, stamps press once, keys press down one step. Nothing drifts.

Density is calm: generous fold padding (48 to 112px), one reading path, short measures for copy (46ch in folds, 68ch on reading pages). Claims sit next to the source that proves them, joined by a leader line.

**Key Characteristics:**
- A paper tape on a lavender ground; folds separated by hairline creases.
- Strokes in violet on a fixed 23-column steno key grid, set in a narrow mono.
- Speaker names in the app's speaker colours (darkened ink variants on paper).
- What the product never does is struck through and stamped VOID in red.
- Every claim stitched to its proof with a leader-line link.
- Buttons are keys: a thick bottom edge that collapses when pressed.

## Colors

The app's own palette, used as paper, crease, ink and one violet; colour means something every time it appears.

### Primary
- **Stroke Violet** (`violet`): every printed stroke, the main Download key, links, focus rings, the active leader line and the current nav item. On paper it is the only saturated colour apart from speaker names.
- **Light Violet** (`violet-2`): reserved second violet from the app palette; not in visible use on light surfaces.
- **Violet Wash** (`violet-soft`): pressed and current states (current nav link, the "All" chip, "Your choice" status, citation pips, the freshly printed stroke row, the focus halo on the Ask field).
- **Violet Hairline** (`violet-line`): text selection, the Ask field border, outlined replay control, the slashes between tool names.

### Secondary
- **Speaker Colours** (`spk-1` to `spk-5`): the app's speaker order, used only as small swatches (9px rounded squares beside names and on chips, the leader-end marker, talk-time bars).
- **Speaker Inks** (`spk-1-ink` to `spk-5-ink`): darker variants of the same hues, used whenever a speaker's name is set as text, so names pass AA on paper.

### Tertiary
- **Void Red** (`void`, with `void-soft` wash): the VOID stamp on things the product does not have, and the recording dot in the sample call. Nothing else.
- **Kept Green** (`ok`): "Stays here" status only.
- **Highlighter** (`mark`): a line targeted from a citation (`:target`) in the names demo.

### Neutral
- **Lavender Ground** (`ground`, `ground-2`): the page itself; `ground-2` is hover fill for nav and index links and the empty track of meters.
- **Tape Paper** (`paper`): every plate, the hero tape, the left-edge spine, the closing fold, paper-ground folds.
- **Folded Paper** (`paper-fold`): the second hero fold, the phone stroke strip, table header rows, quiet notes.
- **Crease** (`crease`): every structural hairline: fold tops, plate borders, key edges, the spine's edges.
- **Rule** (`rule`): lighter internal rows inside a plate (table rows, list rows, caption tops).
- **Ink / Ink 2 / Muted** (`ink`, `ink-2`, `muted`): headings and strong text; body copy in folds and reading pages; timecodes, captions and fine print.

Dark theme maps to the app's dark tokens (ground #0e0e14, paper #1a1a24, crease #31313f, rule #262633, ink #ecebf4, muted #9b98b0, violet #9b8cff with violet-ink #120d2e, void #f87171, ok #4ade80), applied by `prefers-color-scheme` unless `data-theme="light"`, and forced with `data-theme="dark"`. Speaker inks lighten in dark.

### Named Rules
**The Pinned Palette Rule.** Colours come from the app's own stylesheet and nowhere else. A new surface may use these tokens; it may not add a hue.

**The Violet Prints Rule.** Violet means "printed by Undertalk" or "the action": strokes, links, the main key, the current state. Never decorative fills or large backgrounds.

**The Void Is Rare Rule.** Red appears only on VOID stamps and the recording dot. It never signals a generic error or emphasis on this site.

## Typography

**Display Font:** Schibsted Grotesk (with Arial Narrow, sans-serif)
**Body Font:** Atkinson Hyperlegible Next (with system-ui)
**Label/Mono Font:** Martian Mono, set narrow (`font-stretch` 75 to 85%)

**Character:** A dense, newsprint-tight grotesk for what is claimed, a legibility-first text face for what is explained, and a condensed mono for everything the machine prints.

### Hierarchy
- **Display** (760, clamp 2.5 to 4.75rem, 1.04, -0.03em): page H1; in the hero fold set slightly smaller (clamp 2.3 to 4.1rem, 14ch max). Balanced wrapping.
- **Headline** (760, clamp 2 to 3.4rem, 1.04): fold headings; the close runs larger (to 4.4rem, 16ch).
- **Title** (760, 1.3rem, 1.2, -0.015em): plate titles, FAQ questions. Speaker names and table row heads use the display face at 700 to 750 at body size.
- **Body** (400, 1.0625rem, 1.6): running text. Fold copy at 1.12rem in `ink-2`, 46ch max; reading pages at 68ch.
- **Lede** (400, clamp 1.1 to 1.3rem): one line of subcopy under a hero or page title, 40 to 58ch.
- **Tape** (mono, 10.5px, 18px line, 75% width): the key row and stroke rows, one character per grid cell. The spine prints at the same 10.5px on a 16px line.
- **Label** (mono, 0.72 to 0.78rem, 80 to 85% width): timecodes, the tape header ("REC", call meta), channel footnotes, table column heads (these alone are uppercase with 0.08em tracking).

### Named Rules
**The Machine Prints Mono Rule.** The mono face is for things a machine would print: strokes, timecodes, keyboard shortcuts, column heads of a data table. Never for headings or marketing copy.

**The Plain Heading Rule.** Fold headings stand alone as plain sentences. A section's label is printed as strokes on the spine, not as a tracked caps line above the heading.

## Layout

The page is a single column of folds inside a 1360px tape, with a 1200px `wrap` (20px gutter) for header, footer and reading pages. The 64px header is sticky and always carries the Download key.

The homepage below the hero runs on a 150px spine on the left edge (14px under 900px, where spine prints hide). Inside each fold, copy and demo sit on the **23-column steno key grid** (12px column gap): copy spans 9 columns and sticks under the header while the demo (columns 11 to 23) scrolls past; at 1100px copy takes 10 and demo starts at 12; under 900px both span the full width. A fold without a demo spans 15 columns. Fold padding is clamp(48, 7vw, 96px) top and clamp(64, 8vw, 112px) bottom.

The hero tape is two folds (offer, call) at 1 : 1.05, stacking under 1080px; under 700px the call's stroke columns hide and a three-row stroke strip appears beside the offer instead. Reading pages (privacy, features) use a 220px sticky index plus a content column, collapsing to one column at 900px. The download page sets its three systems as equal plates in three columns, stacking at 980px. Wide tables in release notes scroll inside their own block (cells at least 7.5rem, normal word breaking) instead of widening the page.

**The One Grid Rule.** The 23-key steno row is the column system for tape content. New folds place copy and demos on it rather than on a 12-column grid.

## Elevation & Depth

Flat. There are no drop shadows and no colour gradients. Depth is conveyed by stacking flat plates (paper on folded paper on lavender ground) and by 1px crease hairlines. Two pieces of physical depth are native to the world: keys carry a 3px bottom edge that collapses to 1px when pressed (2px on keyboard-shortcut caps), and the VOID stamp sits rotated -8deg over its plate. The spine is drawn with a mask, not a fill fade, to cut its zigzag end.

### Shadow Vocabulary
- **Focus halo** (`box-shadow: 0 0 0 4px var(--violet-soft)`): a flat 4px ring, used on the live Ask field and on a download plate reached by `:target`. It is a solid ring, not a cast shadow.

### Named Rules
**The Stacked Paper Rule.** A surface is raised by putting it on paper with a crease border, never by a shadow. If two layers need separating, change the paper tone or add a hairline.

**The Pattern Is Not a Gradient Rule.** Repeating-gradient patterns are allowed where they draw a physical thing: the segmented level meter, the faint 28px ruling of the file note, the spine's cut edge. Smooth colour fades are not.

## Shapes

Gently rounded plates (12px) and keys (8px), pills (999px) for chips and status, small ticks (2 to 4px) for stamps, citation pips, timecode tags, stroke marks and speaker swatches. Speaker swatches are rounded squares, not dots. Borders are 1px crease hairlines throughout; the absence list uses a dashed crease border to read as an empty slot. The tape strip ends in a 22px zigzag cut. List bullets in folds are short violet strokes (12 by 3px), not dots.

## Components

### Buttons (keys)
Stenotype keys: solid and pressable.
- **Shape:** gently rounded (8px), 48px tall, 1px edge with a 3px bottom edge.
- **Main key:** violet face, white ink, display face at 700; edge is violet mixed 70% with black. One per view region: the Download key, which names the visitor's system once known ("Download for Linux").
- **Plain key:** paper face, ink text, crease edge; hover fills folded paper.
- **Hover / Active:** main key lightens 10% toward white; on press both keys drop 2px while the bottom edge collapses to 1px (120ms step easing).
- **Compact:** 42px, 16px padding, in the header.
- **Choice key** (download page): plain key, left aligned, 60px tall, with a two-line label (format plus hint in the text face).

### Chips (speaker isolation)
- **Style:** pill, 40px, paper with crease border, display face 650; a 9px rounded-square swatch in the speaker colour precedes the name.
- **State:** pressed takes the speaker's ink as border and text over a 12% tint of the speaker colour; the "All" chip presses to violet wash. Selecting a speaker dims every other line to 26% and their talk-time bar segments to 20%.

### Cards / Containers (plates)
- **Corner Style:** 12px.
- **Background:** paper, on ground or folded paper.
- **Shadow Strategy:** none (see Elevation & Depth).
- **Border:** 1px crease; internal rows use `rule`.
- **Internal Padding:** 20 to 22px, up to clamp(20, 3vw, 36px) on large plates.

### Inputs / Fields
The only field is the sample Ask question: a paper plate with a violet-line border and the flat 4px violet-wash halo, with a keyboard-cap hint (mono, 2px bottom edge). Checkboxes in the file note are native.

### Navigation
Sticky header on the ground at 92% opacity with a light backdrop blur and a crease bottom border. Wordmark in the display face at 800, -0.035em. Links in `ink-2` at 600, 8 by 12px, 8px radius; hover fills `ground-2`; the current page takes violet on violet wash. Under 820px the links fold into a 44px menu button opening a paper panel. The compact Download key is always visible.

### Proof link (signature)
A claim stitched to where it can be checked: a 22px hairline leader in muted ink, then underlined violet text ("How capture works, in the source"). Every factual fold ends with one; table rows carry a "Check it" link.

### Stroke rows and utterances (signature)
The key header row (# S T K P W H R A O * E U F R P B L G T S D Z) in muted mono, the vowel keys a step darker. Each utterance is a block of stroke rows pinned to its sentence by a crease leader that turns violet while active and ends in a 7px swatch of the speaker colour; the sentence's words appear in step with their strokes; the newest row flashes violet wash. A running timecode and a replay control sit in the tape head and foot. On phones the stroke columns hide and each speaker name carries the 9px square speaker marker instead.

### Spine (signature)
The narrow strip of white tape paper down the homepage's left edge, crease on both sides, with each fold's heading printed on it as strokes and, for folds during the call, a timecode tag on the crease. It ends in a 22px zigzag cut, 22px below the close.

### VOID stamp (signature)
The absent thing is set struck through in muted ink inside a dashed slot; a red stamp (display face 800, 0.12em tracking, 2px red border over a void-soft wash, 4px radius, rotated -8deg) overlaps its corner. Stamps press once on entry (scale 1.6 to 0.94 to 1, 320ms, staggered 140ms).

### Status pill
"Stays here" in green on a 12% green tint, "Your choice" in violet on violet wash; pill, display face 700 at 0.8rem.

### Motion
Mechanical steps only: stroke rows print on one shared clock, meters step (`steps(6)`), stamps press once, keys drop. Section entrances are a single 14px rise and fade (600ms, ease-out, 70ms stagger) opted in by script. Everything renders in its final static state without script or under `prefers-reduced-motion`.

## Do's and Don'ts

### Do:
- **Do** put new homepage sections in a fold: crease on top, heading printed on the spine, copy and demo on the 23-column key grid.
- **Do** end every factual claim with a proof link to the code or document that shows it.
- **Do** set speaker names in the speaker ink variants (`spk-n-ink`) and keep the raw speaker colours for swatches and bars.
- **Do** use one main violet key per region; secondary actions are plain paper keys.
- **Do** separate layers with paper tone and 1px creases.
- **Do** keep every animation stepped and give it a static final state under reduced motion.

### Don't:
- **Don't** add drop shadows, glows or smooth colour gradients; the only ring is the flat 4px violet-wash halo.
- **Don't** introduce colours outside the app's pinned palette.
- **Don't** use void red for anything but VOID stamps and the recording dot.
- **Don't** set a tracked uppercase label above a heading; the spine already prints the section.
- **Don't** set headings or marketing copy in the mono face.
- **Don't** build a logo wall or a grid of equal feature cards for tools or features; tools are a typeset index separated by violet-line slashes.
- **Don't** use drift, parallax or looping decorative motion.

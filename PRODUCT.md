# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary (confirmed 2026-11-28): professionals bound by confidentiality, such as consultants, lawyers, health and HR people, who run calls with clients or patients and cannot put those recordings in a third-party cloud. They come to the site to decide whether the app is safe enough to install, and often have to justify that choice to someone else (a partner, a compliance owner, a client).

Secondary: developers and Linux users who want an open source, local tool; people who dislike meeting bots joining their calls; Discord communities and remote teams whose calls are not on Zoom, Meet or Teams.

## Product Purpose

Undertalk (formerly WhisperBrain, being renamed) is a desktop meeting notepad. It records both sides of a call, transcribes it on the computer, labels who said what, and turns the user's own notes plus the transcript into a summary, decisions and action items with the AI model the user chooses.

This site exists to get the right people to download the app and to make the privacy claim believable. Success is a download, then a GitHub visit.

## Positioning

Everything that touches audio happens on the user's computer: recording, transcription (sherpa-onnx) and speaker recognition. Audio is never stored. Notes live in a local SQLite file. The only text that leaves the machine goes to the AI server the user configures, and with a local model such as Ollama nothing leaves at all. No bot joins the call, there is no account, and the code is open (MIT), so the claim can be checked rather than trusted.

## Operating Context

- Captures the microphone ("Me") and the computer's sound ("Them") as separate channels, so it works with Zoom, Google Meet, Microsoft Teams, Discord and any app that plays sound, plus in-person meetings and uploaded files.
- Speaker recognition: voice prints, live clustering, one-click naming, voices remembered across meetings, and a pitch/timbre double-check after Stop. Names can also be read from the Meet, Teams, Zoom or Discord window (not yet verified on real calls: do not over-claim).
- AI: any OpenAI-compatible server (Ollama, LM Studio, OpenRouter, hosted APIs). The app does not ship a model.
- Installers: Linux .AppImage and .deb, macOS .dmg, Windows .exe, from GitHub Releases. Builds are unsigned, so macOS and Windows warn on first start.

## Capabilities and Constraints

Confirmed and shipped (app v0.8.0): two-channel recording with live transcript; speaker recognition; summaries from templates (overview, key points, decisions, action items with owners and due dates); per-meeting chat and Ask across all meetings and notes with citations that open their source; topics, topic map, glossary, people; Ctrl K search including "who said it"; floating recorder; meeting assistant and teleprompter (off by default); Google Calendar and iCal; Obsidian/folders, Notion, Linear, webhooks; Markdown/PDF export; read-only MCP server; app lock (a lock screen, not disk encryption); English and Portuguese (pt-PT) interface.

Constraints:
- Do not claim encryption at rest, compliance certifications (GDPR, HIPAA, SOC 2) or legal advice.
- Dictation history is in a branch, not released: keep it off the site until it ships.
- Present Linux, macOS and Windows as equal (user decision 2026-11-28), while the download page states truthfully that installers are unsigned.
- Download and GitHub links point to github.com/nevespvasco/WhisperBrain until the app repository is renamed.
- Undecided: which transcription languages to list; the domain (undertalk.app planned, not bought); trademark search not done.

## Brand Commitments

- Name: Undertalk ("the talk underneath": it listens in the background, without joining the call). Chosen by the user 2026-11-28.
- Voice: calm, direct, honest; short sentences; no AI hype; say what the app does not do as clearly as what it does.
- Palette pinned by the user (2026-11-28): use the app's own colours from ../whisperbrain/ui/styles.css. Light: bg #f4f3fa, bg-2 #eceaf7, card #ffffff, line #e9e7f3, text #1c1a29, text-2 #3d3a52, muted #625f79, accent #6450cb, accent-2 #8a7af0, accent-soft #efecff, ok #15803d, danger #c92a30, warn #b45309, info #2563eb, mark #fff0a8. Dark: bg #0e0e14, card #1a1a24, line #262633, text #ecebf4, muted #9b98b0, accent #9b8cff, accent-2 #b3a8ff, accent-ink #120d2e, accent-soft #262044. Speaker colours (ui/lib.js): #7c5cff #ef6f6c #f59e0b #10b981 #3b82f6 #ec4899 #14b8a6 #8b5cf6 #f97316 #0ea5e9 #84cc16 #e11d48.
- Plan doc with the page map and copy: https://claude.ai/artifact/2uhfzfyokSBssYhFRKnVX1 (its palette and fonts were proposals, now replaced by the pinned palette above).

## Evidence on Hand

- Real app screenshots with fictional people and meetings: ../whisperbrain/docs/screenshots/ (meeting-summary, home, transcript, ask, palette, topics, actions). They may show the old name in the UI.
- Open source repository and MIT licence.
- No testimonials, customer logos, user counts, ratings, press or benchmarks exist. Never fabricate them (user decision 2026-11-28: facts only).

## Product Principles

1. Proof over promise: every claim is something the visitor can verify in the code or the app.
2. Say what stays and what leaves, in plain words, before anything else.
3. Respect the visitor's time the way the app respects their data: no dark patterns, no tracking cookies.
4. Calm confidence, never hype.

## Accessibility & Inclusion

WCAG 2.2 AA as the floor. English first, pt-PT version planned.

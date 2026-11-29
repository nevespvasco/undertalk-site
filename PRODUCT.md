# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary (confirmed 2026-11-28): professionals bound by confidentiality, such as consultants, lawyers, health and HR people, who run calls with clients or patients and cannot put those recordings in a third-party cloud. They come to the site to decide whether the app is safe enough to install, and often have to justify that choice to someone else (a partner, a compliance owner, a client).

Secondary: developers and Linux users who want an open source, local tool; people who dislike meeting bots joining their calls; Discord communities and remote teams whose calls are not on Zoom, Meet or Teams.

## Product Purpose

Undertalk (formerly WhisperBrain; renamed in app version 0.9.1) is a desktop meeting notepad. It records both sides of a call, transcribes it on the computer, labels who said what, and turns the user's own notes plus the transcript into a summary, decisions and action items with the AI model the user chooses.

This site exists to get the right people to download the app and to make the privacy claim believable. Success is a download, then a GitHub visit.

## Positioning

Everything that touches audio happens on the user's computer: recording, transcription (sherpa-onnx) and speaker recognition. Audio is never stored. Notes live in a local SQLite file. The only text that leaves the machine goes to the AI server the user configures, and with a local model such as Ollama nothing leaves at all. No bot joins the call, there is no account, and the code is open (MIT), so the claim can be checked rather than trusted.

## Operating Context

- Captures the microphone ("Me") and the computer's sound ("Them") as separate channels, so it works with Zoom, Google Meet, Microsoft Teams, Discord and any app that plays sound, plus in-person meetings and uploaded files.
- Speaker recognition: voice prints, live clustering, one-click naming, voices remembered across meetings, and a pitch/timbre double-check after Stop. Names can also be read from the Meet, Teams, Zoom or Discord window (not yet verified on real calls: do not over-claim).
- AI: any OpenAI-compatible server (Ollama, LM Studio, OpenRouter, hosted APIs). The app does not ship a model.
- Installers: Linux .AppImage and .deb, macOS .dmg, Windows .exe, from GitHub Releases. Builds are unsigned, so macOS and Windows warn on first start.

## Capabilities and Constraints

Confirmed and shipped (app v0.8.0): two-channel recording with live transcript; speaker recognition; summaries from templates (overview, key points, decisions, action items with owners and due dates); per-meeting chat and Ask across all meetings and notes with citations that open their source; topics, topic map, glossary, people; Ctrl K search including "who said it"; floating recorder; meeting assistant and teleprompter (off by default); Google Calendar and iCal; Obsidian/folders, Notion, Linear, webhooks; Markdown/PDF export; read-only MCP server; app lock (a lock screen, not disk encryption); English and Portuguese (pt-PT) interface. Added in v0.10.0: dictation with a searchable history and learned corrections.

Constraints:
- Do not claim encryption at rest, compliance certifications (GDPR, HIPAA, SOC 2) or legal advice.
- Dictation (hold to talk, Dictations history, learned corrections, own words) shipped in app v0.10.0 (2026-11-29). Holding the key works only on Linux X11; elsewhere it is press / press: say so wherever hold-to-talk is mentioned.
- Present Linux, macOS and Windows as equal (user decision 2026-11-28), while the download page states truthfully that installers are unsigned.
- Download and GitHub links point to github.com/nevespvasco/Undertalk (renamed from WhisperBrain on 2026-11-28; GitHub redirects the old address).
- Undecided: which transcription languages to list; the domain (undertalk.app planned, not bought); trademark search not done.

## Brand Commitments

- Name: Undertalk ("the talk underneath": it listens in the background, without joining the call). Chosen by the user 2026-11-28.
- Voice: calm, direct, honest; short sentences; no AI hype; say what the app does not do as clearly as what it does.
- Rebrand (user, 2026-11-28): "a modern design, sophisticated, clean, and expensive", built from scratch with a new logo. Look references named by the user: dribbble.com/shots/27026874 (AI voice transcription site: silver-white, black pill buttons, glowing voice orb, product window), dribbble.com/shots/26057663 (Optikka: stone ground, hairline grid, huge grotesk, sculptural object), dribbble.com/shots/27297245 (clean white SaaS, soft grey UI cards, black pills).
- Confirmed choices (2026-11-28): colours are silver and near-black with the app's violet (#6450cb, #8a7af0, #b3a8ff) used only as a luminous voice glow; the logo is a symbol plus wordmark; the hero is a live voice-to-notes moment. The app's speaker colours stay for names in transcripts. This replaces the earlier "use the app's palette everywhere" pin.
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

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

Everything that touches audio happens on the user's computer: recording, transcription (sherpa-onnx) and speaker recognition. Audio is never stored. Notes live in a local SQLite file. Text leaves the machine only when the user chooses it: to the AI they configured (none, with the built-in AI or a local one such as Ollama), to a web search they start for a meeting brief, or as a write-back they approve (Slack, Notion, Obsidian, Linear, GitHub, a webhook). Each is opt-in or a click: web searches and Grok show the exact text first, and write-backs wait for the user's approval. No bot joins the call, there is no account, and the code is open (MIT), so the claim can be checked rather than trusted. Because of that, the site says "stay on your computer" and "audio never leaves", not "nothing ever leaves" (changed 2026-12-03).

## Operating Context

- Captures the microphone ("Me") and the computer's sound ("Them") as separate channels, so it works with Zoom, Google Meet, Microsoft Teams, Discord and any app that plays sound, plus in-person meetings and uploaded files.
- Speaker recognition: voice prints, live clustering, one-click naming, voices remembered across meetings, and a pitch/timbre double-check after Stop. Names can also be read from the Meet, Teams, Zoom or Discord window (not yet verified on real calls: do not over-claim).
- AI, three ways (since 0.12.0): on this computer (the built-in text AI since 0.13.0, or Ollama, LM Studio or any OpenAI-compatible server), an API key (Claude, OpenAI, Gemini, Grok, OpenRouter, Groq), or the user's own subscription through Claude Code, Codex or Gemini CLI. The built-in AI is Qwen3-4B-Instruct-2507 (about 2.4 GB, downloaded from Setup, about 6.5 GB of free memory) and has only been exercised on Linux x64: say so wherever it is mentioned.
- Installers: Linux .AppImage and .deb, macOS .dmg, Windows .exe, from GitHub Releases. Builds are unsigned, so macOS and Windows warn on first start. Since 0.15.1 the Linux downloads are about 130 to 160 MB (they were 320 to 395 MB). Only Linux has been tried on real hardware; macOS and Windows "have not been tried on a real call yet".

## Capabilities and Constraints

Confirmed and shipped (app v0.8.0): two-channel recording with live transcript; speaker recognition; summaries from templates (overview, key points, decisions, action items with owners and due dates); per-meeting chat and Ask across all meetings and notes with citations that open their source; topics, topic map, glossary, people; Ctrl K search including "who said it"; floating recorder; meeting assistant and teleprompter (off by default); Google Calendar and iCal; Obsidian/folders, Notion, Linear, webhooks; Markdown/PDF export; read-only MCP server; app lock (a lock screen, not disk encryption); English and Portuguese (pt-PT) interface. Added in v0.10.0: dictation with a searchable history and learned corrections.

Added in v0.12.0 to v0.15.3 (app repository, tag v0.15.3):
- 0.12: choice of AI provider (see above); dictation can type while you speak (word by word, after each pause, or at the end); a Models and performance page; a quick text model for titles and rules; settings search and a grouped menu.
- 0.12.1: words taught to dictation also help meeting transcription.
- 0.13: "Your day" (meetings, what waits on you, what is owed; optional morning and evening notices); one Tasks list that joins promises from calls, typed tasks, Obsidian `- [ ]` lines and GitHub items; suggested asks from Slack that become tasks only when accepted; Projects linked to Slack, repos, folders, Notion and Linear; Ideas (typed or by voice, or a 💡 reaction in Slack); the built-in AI; MCP proposals into the Inbox; approved write-backs (tick a task in Obsidian, post a summary to a project's Slack channel); notes language per meeting.
- 0.14: each Obsidian vault added separately; Ask over Obsidian notes; internet research in the meeting brief, only on a click, showing the searches first (DuckDuckGo, Brave with the user's key, or the user's AI server).
- 0.15: two workspaces, Studio (the default, with Today, Ask, Library, Setup) and Insights (widgets, a "now" card, one bar that finds as you type and asks the AI on Enter, files beside it); Reminders; Telegram chat import from a Telegram Desktop export (no live Telegram sign-in yet); Slack sign-in (OAuth) instead of a pasted token; hand a task to Grok (opt-in, user's own xAI key, the exact text shown first, placeholders for emails, phones and keys); free web search with the user's own SearXNG or Wikipedia; changing settings by asking; send action items to Linear, GitHub issues, a Notion database, an Obsidian tasks note or a webhook.
- 0.15.1 to 0.15.3: much smaller Linux downloads, faster long meetings and backups, the speech engine frees memory when idle, recording one application no longer falls back to everything.

Constraints:
- Say what is opt-in. Hosted AI, web research in the brief, Grok, Slack and Telegram, and every write-back are off until the user turns them on, and each shows the text first or needs an approval. Do not describe the app as "nothing ever leaves".
- Grok, the service connections (GitHub, Slack, Discord, Gmail, Notion, Linear) and Telegram import were tested only against simulated servers or exports; the meeting-window name reading has not met a real call. Do not call any of them proven on real accounts.
- Do not claim encryption at rest, compliance certifications (GDPR, HIPAA, SOC 2) or legal advice.
- Dictation (hold to talk, Dictations history, learned corrections, own words) shipped in app v0.10.0 (2026-11-29). Holding the key works only on Linux X11; elsewhere it is press / press: say so wherever hold-to-talk is mentioned.
- Present Linux, macOS and Windows as equal (user decision 2026-11-28), while the download page states truthfully that installers are unsigned.
- Download and GitHub links point to github.com/nevespvasco/Undertalk (renamed from WhisperBrain on 2026-11-28; GitHub redirects the old address).
- Undecided: which transcription languages to list; the domain (undertalk.app planned, not bought); trademark search not done.

## Brand Commitments

- Name: Undertalk ("the talk underneath": it listens in the background, without joining the call). Chosen by the user 2026-11-28.
- Voice: calm, direct, honest; short sentences; no AI hype; say what the app does not do as clearly as what it does.
- Rebrand (user, 2026-11-28): "a modern design, sophisticated, clean, and expensive", built from scratch with a new logo. Look references named by the user: dribbble.com/shots/27026874 (AI voice transcription site: silver-white, black pill buttons, glowing voice orb, product window), dribbble.com/shots/26057663 (Optikka: stone ground, hairline grid, huge grotesk, sculptural object), dribbble.com/shots/27297245 (clean white SaaS, soft grey UI cards, black pills).
- Confirmed choices (2026-11-28): colours are silver and near-black with the app's violet (#6450cb, #8a7af0, #b3a8ff) used as a luminous voice glow; the logo is a symbol plus wordmark; the hero is a live voice-to-notes moment. The app's speaker colours stay for names in transcripts. This replaces the earlier "use the app's palette everywhere" pin.
- Changed 2026-12-03 (user): the site follows the app again for the one main action. The Download button is a violet pill (#6450cb) and the current nav link has a violet tint, because the app moved back to a violet main action after 0.9.1. Corner radii follow the app too (14, 20, 28px). The earlier "black pill" choice is replaced.
- Plan doc with the page map and copy: https://claude.ai/artifact/2uhfzfyokSBssYhFRKnVX1 (its palette and fonts were proposals, now replaced by the pinned palette above).

## Evidence on Hand

- Real app screenshots with fictional people and meetings: ../undertalk/docs/screenshots/ (meeting-summary, home, transcript, ask, palette, topics, actions). They are from 2026-11-27 and show the old WhisperBrain look and name; none shows Insights, Tasks or Your day. The site's demos are drawn in the site's own style instead (checked 2026-12-03).
- Open source repository and MIT licence.
- No testimonials, customer logos, user counts, ratings, press or benchmarks exist. Never fabricate them (user decision 2026-11-28: facts only).

## Product Principles

1. Proof over promise: every claim is something the visitor can verify in the code or the app.
2. Say what stays and what leaves, in plain words, before anything else.
3. Respect the visitor's time the way the app respects their data: no dark patterns, no tracking cookies.
4. Calm confidence, never hype.

## Accessibility & Inclusion

WCAG 2.2 AA as the floor. English first, pt-PT version planned.

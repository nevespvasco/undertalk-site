// /llms.txt: an index of the app's docs for AI agents (https://llmstxt.org).
// It only links to the Markdown files in the app repository; the facts live there.
// User docs point at the release tag, so an agent reads what matches the app people
// have installed. Docs for changing the code point at main, where the code is.

import { REPO } from './links.ts';

const raw = (ref: string, path: string) => `https://raw.githubusercontent.com/${REPO}/${ref}/${path}`;

/** The text of /llms.txt. `tag` is the latest release; without it the user docs follow main. */
export function buildLlmsTxt(tag?: string): string {
  const ref = tag ?? 'main';
  const at = tag ? `release ${tag}` : 'the main branch (the latest release could not be read when this site was built)';
  const doc = (path: string) => raw(ref, path);
  const code = (path: string) => raw('main', path);

  return `# Undertalk

> A private AI notepad for meetings on Linux, macOS and Windows. It records both sides of a call, transcribes it and tells the voices apart on the computer, and turns the call into notes, decisions and to-dos with the AI model the person chooses. Open source (MIT), no account, no bot in the call.

Undertalk is a desktop app people install, not a hosted API. An agent can help someone install and set it up, connect to it as a read-only MCP server to search their meetings and notes, or receive what it exports (webhooks, Notion, Obsidian, Linear).

The links are the plain Markdown of each page, as of ${at}. Before writing anything that touches Undertalk, know that audio is never stored, the only text that leaves the computer goes to the AI server the person configured, and the MCP server cannot write and never shares a source marked private.

## Set it up

- [README](${doc('README.md')}): what it does, installers, quick start, connecting an AI server (Ollama or any OpenAI-compatible one), privacy

## Connect an agent or another tool

- [MCP server](${doc('docs/mcp.md')}): add Undertalk to Claude Code, Claude Desktop or Cursor; the read-only tools (search, notes, people, commitments, decisions)
- [Integrations](${doc('docs/integrations.md')}): Google Calendar, Notion, Linear, Discord, Obsidian and signed webhooks
- [Connecting services](${doc('docs/services.md')}): GitHub, Slack, Discord, Gmail, Notion and Linear as read-only sources
- [Access grants](${doc('docs/access.md')}): what each connected source may give, who may see it, and which actions it may propose

## Optional

- [Meeting assistant](${doc('docs/assistant.md')}): live suggestions during a call, and what the AI is given
- [Names from the meeting window](${doc('docs/meeting-names.md')}): how speaker names are read from Meet, Teams, Zoom and Discord
- [Mail from Outlook, IMAP and mbox](${doc('docs/access-mail.md')}): mail sources other than Gmail
- [Security policy](${doc('SECURITY.md')}): how to report a vulnerability
- [AGENTS.md](${code('AGENTS.md')}): start here to change the app's code
- [Contributing](${code('CONTRIBUTING.md')}): setup, tests and how changes are made
- [Architecture](${code('docs/architecture.md')}): the module map
`;
}

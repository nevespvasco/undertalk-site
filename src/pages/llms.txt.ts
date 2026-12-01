import type { APIRoute } from 'astro';
import { getLatest } from '../lib/release.ts';
import { buildLlmsTxt } from '../lib/llms.ts';

// An index of the docs for AI agents, pinned to the latest release when the site is built.
export const GET: APIRoute = async () =>
  new Response(buildLlmsTxt((await getLatest())?.tag), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });

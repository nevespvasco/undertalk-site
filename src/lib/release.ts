// Release data from the app's GitHub repository, read at build time.
// Every function here fails soft: the site always builds, and pages fall back
// to the releases page when GitHub cannot be reached.

import { REPO_API, links } from './links.ts';

export interface Asset {
  name: string;
  url: string;
  size: number;
}

export interface Release {
  tag: string;
  name: string;
  date: string;
  url: string;
  html: string;
  assets: Asset[];
}

export interface Downloads {
  linux: { appimage?: Asset; deb?: Asset };
  mac: { arm?: Asset; intel?: Asset };
  windows: { setup?: Asset; portable?: Asset };
  checksums?: Asset;
}

const find = (assets: Asset[], test: (n: string) => boolean) => assets.find((a) => test(a.name));

/** One installer per system and format, chosen by file name. */
export function pickDownloads(assets: Asset[]): Downloads {
  return {
    linux: {
      appimage: find(assets, (n) => n.endsWith('.AppImage')),
      deb: find(assets, (n) => n.endsWith('.deb')),
    },
    mac: {
      arm: find(assets, (n) => n.endsWith('.dmg') && n.includes('arm64')),
      intel: find(assets, (n) => n.endsWith('.dmg') && !n.includes('arm64')),
    },
    windows: {
      setup: find(assets, (n) => n.endsWith('.exe') && /setup/i.test(n)),
      portable: find(assets, (n) => n.endsWith('.exe') && /portable/i.test(n)),
    },
    checksums: find(assets, (n) => /sha256sums/i.test(n)),
  };
}

interface GhAsset {
  name: string;
  browser_download_url: string;
  size: number;
}

interface GhRelease {
  tag_name: string;
  name: string | null;
  published_at: string;
  html_url: string;
  body_html?: string;
  draft: boolean;
  prerelease: boolean;
  assets: GhAsset[];
}

const toRelease = (r: GhRelease): Release => ({
  tag: r.tag_name,
  name: r.name || r.tag_name,
  date: r.published_at,
  url: r.html_url,
  html: r.body_html ?? '',
  assets: r.assets.map((a) => ({ name: a.name, url: a.browser_download_url, size: a.size })),
});

let cache: Promise<Release[]> | undefined;

/** Published releases, newest first. Empty when GitHub cannot be reached. */
export function getReleases(): Promise<Release[]> {
  cache ??= (async () => {
    try {
      const token = process.env.GITHUB_TOKEN;
      const res = await fetch(`${REPO_API}/releases?per_page=20`, {
        headers: {
          Accept: 'application/vnd.github.html+json',
          'User-Agent': 'undertalk-site-build',
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        signal: AbortSignal.timeout(10_000),
      });
      if (!res.ok) {
        console.warn(`[release] GitHub answered ${res.status}; building without release data.`);
        return [];
      }
      const list = (await res.json()) as GhRelease[];
      return list.filter((r) => !r.draft && !r.prerelease).map(toRelease);
    } catch (err) {
      console.warn(`[release] Could not reach GitHub (${String(err)}); building without release data.`);
      return [];
    }
  })();
  return cache;
}

export async function getLatest(): Promise<Release | undefined> {
  return (await getReleases())[0];
}

export const fallbackUrl = links.latest;

export const formatSize = (bytes: number) => `${Math.round(bytes / 1_000_000)} MB`;

export const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

// src/lib/youtube.ts — Strict YouTube URL parsing.
//
// Only real YouTube hosts are accepted, so a URL such as
// "https://evil.example/login?v=abcdefghijk" is rejected. Keep this in sync
// with normalizeYoutubeUrl() in api/index.php, which enforces the same rule
// on the server.

const YOUTUBE_HOSTS = new Set([
  'youtube.com',
  'www.youtube.com',
  'm.youtube.com',
  'music.youtube.com',
  'youtube-nocookie.com',
  'www.youtube-nocookie.com',
  'youtu.be',
  'www.youtu.be',
]);

const VIDEO_ID = /^[A-Za-z0-9_-]{11}$/;

/** Returns the 11-character video ID, or null if the URL is not a YouTube video link. */
export function getYoutubeId(url: string | null | undefined): string | null {
  if (!url) return null;
  let raw = url.trim();
  if (!/^[a-z][a-z0-9+.-]*:/i.test(raw)) raw = `https://${raw}`;

  let u: URL;
  try {
    u = new URL(raw);
  } catch {
    return null;
  }
  if (u.protocol !== 'https:' && u.protocol !== 'http:') return null;

  const host = u.hostname.toLowerCase();
  if (!YOUTUBE_HOSTS.has(host)) return null;

  const parts = u.pathname.split('/').filter(Boolean);
  let id: string | null | undefined;
  if (host === 'youtu.be' || host === 'www.youtu.be') {
    id = parts[0];
  } else if (parts[0] === 'watch') {
    id = u.searchParams.get('v');
  } else if (['embed', 'shorts', 'live', 'v'].includes(parts[0])) {
    id = parts[1];
  }
  return id && VIDEO_ID.test(id) ? id : null;
}

/** Canonical watch URL for a video ID. Always link to this, never to the stored raw URL. */
export function youtubeWatchUrl(id: string): string {
  return `https://www.youtube.com/watch?v=${id}`;
}

/** Light CDN warm helpers — avoid flooding origin with HEAD/Range storms. */

const warmedUrls = new Set<string>();

export function isHlsUrl(url: string) {
  return /\.m3u8($|\?)/i.test(url);
}

/**
 * Soft-warm only. Uses a tiny ranged GET for MP4 / full GET for tiny HLS playlists.
 * Do not call this for every card on the page — only on intentional hover/open.
 */
export function warmDemoUrl(url: string) {
  if (!url || warmedUrls.has(url)) return;
  warmedUrls.add(url);

  try {
    if (isHlsUrl(url)) {
      void fetch(url, {
        method: "GET",
        mode: "cors",
        credentials: "omit",
        cache: "default",
      }).catch(() => undefined);
      return;
    }

    // 64KB is enough to open the TCP/TLS path without downloading a 200MB file.
    void fetch(url, {
      method: "GET",
      mode: "cors",
      credentials: "omit",
      headers: { Range: "bytes=0-65535" },
      cache: "default",
    }).catch(() => undefined);
  } catch {
    /* ignore */
  }
}

export function clearWarmMark(url: string) {
  warmedUrls.delete(url);
}

/** @deprecated Kept for callers; probing missing HLS URLs caused reset spam. */
export async function probeDemoUrl(_url: string, _timeoutMs = 8000): Promise<boolean> {
  return false;
}

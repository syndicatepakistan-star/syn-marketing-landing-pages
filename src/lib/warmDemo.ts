/** Shared CDN warm helpers for demo videos (cold Cloudflare/origin). */

const warmedUrls = new Set<string>();
const probeCache = new Map<string, boolean>();

export function isHlsUrl(url: string) {
  return /\.m3u8($|\?)/i.test(url);
}

/** Best-effort wake of edge/origin before the user opens a demo. */
export function warmDemoUrl(url: string) {
  if (!url || warmedUrls.has(url)) return;
  warmedUrls.add(url);

  try {
    if (isHlsUrl(url)) {
      void fetch(url, {
        method: "GET",
        mode: "cors",
        credentials: "omit",
        cache: "force-cache",
      }).catch(() => undefined);
      return;
    }

    void fetch(url, {
      method: "GET",
      mode: "cors",
      credentials: "omit",
      headers: { Range: "bytes=0-1048575" },
      cache: "force-cache",
    }).catch(() => undefined);
  } catch {
    /* ignore */
  }
}

export function clearWarmMark(url: string) {
  warmedUrls.delete(url);
}

/** Probe whether a CDN object exists (cached per session). */
export async function probeDemoUrl(url: string, timeoutMs = 8000): Promise<boolean> {
  if (!url) return false;
  if (probeCache.has(url)) return probeCache.get(url)!;

  const ctrl = new AbortController();
  const timer = window.setTimeout(() => ctrl.abort(), timeoutMs);

  try {
    const res = await fetch(url, {
      method: "HEAD",
      mode: "cors",
      credentials: "omit",
      signal: ctrl.signal,
    });
    // Some origins block HEAD — fall back to a tiny ranged GET.
    if (res.status === 405 || res.status === 501) {
      const ranged = await fetch(url, {
        method: "GET",
        mode: "cors",
        credentials: "omit",
        headers: { Range: "bytes=0-1" },
        signal: ctrl.signal,
      });
      const ok = ranged.ok || ranged.status === 206;
      probeCache.set(url, ok);
      return ok;
    }
    const ok = res.ok || res.status === 206;
    probeCache.set(url, ok);
    return ok;
  } catch {
    // HEAD may fail CORS; try GET range as last resort.
    try {
      const ranged = await fetch(url, {
        method: "GET",
        mode: "cors",
        credentials: "omit",
        headers: { Range: "bytes=0-1" },
        signal: ctrl.signal,
      });
      const ok = ranged.ok || ranged.status === 206;
      probeCache.set(url, ok);
      return ok;
    } catch {
      probeCache.set(url, false);
      return false;
    }
  } finally {
    window.clearTimeout(timer);
  }
}

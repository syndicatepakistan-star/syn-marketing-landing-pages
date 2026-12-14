/**
 * Public demo CDN warm helpers.
 *
 * First in-page plays on cdn.the-syndicate.com often hit ERR_CONNECTION_RESET
 * until the browser's TLS/connection to the CDN is warmed (same as opening
 * the URL in a new tab, then reloading).
 *
 * Backend health-checks cannot fix this — only the user's browser can warm
 * its own path to the CDN. We probe with a disposable <video> so we do not
 * depend on CDN CORS for fetch().
 */

export function isHlsUrl(url: string) {
  return /\.m3u8($|\?)/i.test(url);
}

const warmedOk = new Set<string>();
const inFlight = new Map<string, Promise<boolean>>();

export function isDemoWarmed(url: string) {
  return warmedOk.has(url);
}

function probeOnce(url: string, timeoutMs: number): Promise<boolean> {
  if (!url || typeof document === "undefined") return Promise.resolve(false);

  return new Promise((resolve) => {
    const probe = document.createElement("video");
    probe.preload = "auto";
    probe.muted = true;
    probe.playsInline = true;
    probe.setAttribute("aria-hidden", "true");
    // Keep off-layout; some browsers are flaky with detached media probes.
    probe.style.cssText =
      "position:fixed;left:-9999px;top:0;width:1px;height:1px;opacity:0;pointer-events:none";
    document.body.appendChild(probe);

    let settled = false;
    const done = (ok: boolean) => {
      if (settled) return;
      settled = true;
      probe.removeAttribute("src");
      try {
        probe.load();
      } catch {
        /* ignore */
      }
      probe.remove();
      resolve(ok);
    };

    probe.addEventListener("loadeddata", () => done(true), { once: true });
    probe.addEventListener("loadedmetadata", () => done(true), { once: true });
    probe.addEventListener("canplay", () => done(true), { once: true });
    probe.addEventListener("error", () => done(false), { once: true });
    window.setTimeout(() => done(false), timeoutMs);
    probe.src = url;
  });
}

/**
 * Warm CDN/TLS for one demo URL. Retries on failure (first-hit reset pattern).
 * Resolves true when the browser successfully read metadata at least once.
 */
export async function warmDemoUrl(
  url: string,
  timeoutMs = 2500,
  maxAttempts = 3,
): Promise<boolean> {
  if (!url || typeof document === "undefined") return false;
  if (warmedOk.has(url)) return true;

  const existing = inFlight.get(url);
  if (existing) return existing;

  const run = (async () => {
    for (let attempt = 0; attempt < maxAttempts; attempt++) {
      const ok = await probeOnce(url, timeoutMs);
      if (ok) {
        warmedOk.add(url);
        return true;
      }
      // Brief gap — mirrors manual reload that usually succeeds next try.
      await new Promise((r) => window.setTimeout(r, 400 + attempt * 500));
    }
    return warmedOk.has(url);
  })();

  inFlight.set(url, run);
  try {
    return await run;
  } finally {
    inFlight.delete(url);
  }
}

/** Fire-and-forget pre-warm used before the user clicks Watch Demo. */
export function prewarmDemoUrl(url: string) {
  if (!url || warmedOk.has(url) || inFlight.has(url)) return;
  void warmDemoUrl(url, 2800, 4);
}

export function clearWarmMark(url?: string) {
  if (!url) {
    warmedOk.clear();
    return;
  }
  warmedOk.delete(url);
}

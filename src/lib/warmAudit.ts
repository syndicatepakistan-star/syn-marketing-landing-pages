/**
 * Founder-audit CDN warm — isolated from demo warm (`warmDemo.ts`).
 * Cold hits to cdn.the-syndicate.com often ERR_CONNECTION_RESET on first try;
 * retries usually succeed once TLS/path is warm.
 */

const warmedOk = new Set<string>();
const inFlight = new Map<string, Promise<boolean>>();

export function isAuditWarmed(url: string) {
  return warmedOk.has(url);
}

function probeOnce(url: string, timeoutMs: number): Promise<boolean> {
  if (!url || typeof document === "undefined") return Promise.resolve(false);

  return new Promise((resolve) => {
    const probe = document.createElement("video");
    probe.preload = "metadata";
    probe.muted = true;
    probe.playsInline = true;
    probe.setAttribute("aria-hidden", "true");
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

    probe.addEventListener("loadedmetadata", () => done(true), { once: true });
    probe.addEventListener("loadeddata", () => done(true), { once: true });
    probe.addEventListener("canplay", () => done(true), { once: true });
    probe.addEventListener("error", () => done(false), { once: true });
    window.setTimeout(() => done(false), timeoutMs);
    probe.src = url;
  });
}

/** Warm one audit URL with retries (first-hit CDN reset pattern). */
export async function warmAuditUrl(
  url: string,
  timeoutMs = 8000,
  maxAttempts = 6,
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
      await new Promise((r) => window.setTimeout(r, 500 + attempt * 600));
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

export function clearAuditWarmMark(url?: string) {
  if (!url) {
    warmedOk.clear();
    return;
  }
  warmedOk.delete(url);
}

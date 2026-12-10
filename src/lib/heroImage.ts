/** Derive responsive AVIF/WebP/JPG sources from a pack hero path. */
export function heroImageSources(heroImage: string) {
  const base = heroImage.replace(/\.(avif|webp|jpe?g)$/i, "");
  const file = base.split("/").pop() ?? "";
  const isNeon = file.endsWith("-neon");

  return {
    jpg: `${base}.jpg`,
    webp: `${base}.webp`,
    avif: isNeon && file === "ai-content-automation-neon" ? `${base}.avif` : null,
    webpSrcSet: isNeon
      ? `${base}-360w.webp 360w, ${base}-540w.webp 540w, ${base}.webp 686w`
      : undefined,
    avifSrcSet:
      isNeon && file === "ai-content-automation-neon"
        ? `${base}-360w.avif 360w, ${base}-540w.avif 540w, ${base}.avif 571w`
        : undefined,
    thumb: isNeon ? `${base}-360w.webp` : `${base}.webp`,
    // Match hero stage: mobile full-bleed column ≈ 92vw; desktop sticky half ≈ 35–42vw.
    sizes: "(max-width: 639px) 92vw, (max-width: 1023px) 48vw, 36vw",
  };
}

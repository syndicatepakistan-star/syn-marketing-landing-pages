/** Prefer WebP module thumbs when present; keep original as fallback. */
export function moduleImageSources(image: string) {
  const webp = image.replace(/\.(jpe?g|png)$/i, ".webp");
  const hasWebpCandidate = webp !== image;
  return {
    src: image,
    webp: hasWebpCandidate ? webp : null,
    sizes: "(max-width: 639px) 92vw, (max-width: 1023px) 46vw, 320px",
  };
}

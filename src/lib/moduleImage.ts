/** Encode each path segment so spaces in filenames are valid in src / srcset. */
function encodeAssetPath(path: string): string {
  return path
    .split("/")
    .map((segment) => {
      if (!segment) return segment;
      try {
        return encodeURIComponent(decodeURIComponent(segment));
      } catch {
        return encodeURIComponent(segment);
      }
    })
    .join("/");
}

/** Prefer WebP module thumbs when present; keep original as fallback. */
export function moduleImageSources(image: string) {
  const webp = image.replace(/\.(jpe?g|png)$/i, ".webp");
  const hasWebpCandidate = webp !== image;
  const src = encodeAssetPath(image);
  return {
    src,
    webp: hasWebpCandidate ? encodeAssetPath(webp) : null,
    sizes: "(max-width: 639px) 92vw, (max-width: 1023px) 46vw, 320px",
  };
}

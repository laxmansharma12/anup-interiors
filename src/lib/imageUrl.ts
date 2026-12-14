/**
 * Appends ImageKit on-the-fly optimization parameters (`f-auto`, `q-<quality>`,
 * `w-<width>`, `c-at_max`) to ImageKit CDN URLs so visitors automatically receive
 * crisp WebP/AVIF images without enlarging smaller images.
 * Non-ImageKit local paths (e.g. `/modular-kitchen/...`) are returned unchanged.
 */
export function getOptimizedImageUrl(
  src: string,
  width = 1200,
  quality = 85
): string {
  if (!src) return src;

  const isImageKit =
    src.includes("ik.imagekit.io/") ||
    (process.env.NEXT_PUBLIC_IMAGEKIT_URL_ENDPOINT &&
      !process.env.NEXT_PUBLIC_IMAGEKIT_URL_ENDPOINT.includes("<") &&
      src.startsWith(process.env.NEXT_PUBLIC_IMAGEKIT_URL_ENDPOINT));

  if (!isImageKit) {
    return src;
  }

  try {
    const parsed = new URL(src);
    if (!parsed.searchParams.has("tr")) {
      parsed.searchParams.set("tr", `w-${width},c-at_max,f-auto,q-${quality}`);
    }
    return parsed.toString();
  } catch {
    return src;
  }
}

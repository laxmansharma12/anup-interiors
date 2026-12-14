/**
 * Resizes and compresses oversized photos in the browser before upload so large
 * 5-20 MB camera/phone files upload fast while retaining crisp visual quality.
 * Leaves small files (< 450 KB) and non-raster/animated formats untouched.
 */
export async function compressImageBeforeUpload(
  file: File,
  options: { maxDimension?: number; quality?: number; minBytesToOptimize?: number } = {}
): Promise<File> {
  const {
    maxDimension = 2400,
    quality = 0.9,
    minBytesToOptimize = 450 * 1024,
  } = options;

  if (
    typeof window === "undefined" ||
    !file.type.startsWith("image/") ||
    file.type === "image/gif" ||
    file.type === "image/svg+xml" ||
    file.size <= minBytesToOptimize
  ) {
    return file;
  }

  try {
    const bitmap = await createImageBitmap(file);
    const { width, height } = bitmap;

    const scale = Math.min(1, maxDimension / Math.max(width, height));
    const targetWidth = Math.max(1, Math.round(width * scale));
    const targetHeight = Math.max(1, Math.round(height * scale));

    // If dimensions are already within limit and file is under 1.5 MB, keep original
    if (scale === 1 && file.size < 1.5 * 1024 * 1024) {
      bitmap.close();
      return file;
    }

    const canvas = document.createElement("canvas");
    canvas.width = targetWidth;
    canvas.height = targetHeight;
    const ctx = canvas.getContext("2d");
    if (!ctx) {
      bitmap.close();
      return file;
    }

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(bitmap, 0, 0, targetWidth, targetHeight);
    bitmap.close();

    const outputMime = "image/webp";

    let blob = await new Promise<Blob | null>((resolve) =>
      canvas.toBlob(resolve, outputMime, quality)
    );
    let finalExt = "webp";
    let finalMime = outputMime;

    if (!blob) {
      finalMime = "image/jpeg";
      finalExt = "jpg";
      blob = await new Promise<Blob | null>((resolve) =>
        canvas.toBlob(resolve, finalMime, quality)
      );
    }

    if (!blob || blob.size >= file.size) {
      return file;
    }

    const baseName = file.name.replace(/\.[^.]+$/, "");
    return new File([blob], `${baseName}.${finalExt}`, {
      type: finalMime,
      lastModified: Date.now(),
    });
  } catch {
    return file;
  }
}

import fs from "fs/promises";
import path from "path";

export type OrderedMediaManifestEntry =
  | { type: "url"; url: string; fileId?: string }
  | { type: "file"; fileIndex: number };

/**
 * Saves a single uploaded File to `public/uploads/` when ImageKit is not
 * configured (local fallback mode) and returns its public URL path.
 */
export async function saveLocalUploadFile(file: File): Promise<string> {
  const uploadsDir = path.join(process.cwd(), "public", "uploads");
  await fs.mkdir(uploadsDir, { recursive: true });

  const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "-");
  const fileName = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}-${safeName}`;
  const buffer = Buffer.from(await file.arrayBuffer());
  await fs.writeFile(path.join(uploadsDir, fileName), buffer);

  return `/uploads/${fileName}`;
}

/**
 * Resolves an ordered list of image URLs and optional ImageKit fileIds from a
 * FormData payload, preserving the exact drag-and-drop order via `manifest`.
 */
export async function resolveOrderedFormDataMedia(
  formData: FormData
): Promise<{ images: string[]; imageFileIds: string[] }> {
  const files = formData
    .getAll("files")
    .filter((entry): entry is File => entry instanceof File && entry.size > 0);

  const rawManifest = String(formData.get("manifest") || "").trim();
  if (rawManifest) {
    try {
      const parsed = JSON.parse(rawManifest) as OrderedMediaManifestEntry[];
      if (Array.isArray(parsed)) {
        const images: string[] = [];
        const imageFileIds: string[] = [];
        for (const entry of parsed) {
          if (entry.type === "url" && entry.url?.trim()) {
            images.push(entry.url.trim());
            if (entry.fileId?.trim()) {
              imageFileIds.push(entry.fileId.trim());
            }
          } else if (entry.type === "file") {
            const file = files[entry.fileIndex];
            if (file) {
              images.push(await saveLocalUploadFile(file));
            }
          }
        }
        return { images, imageFileIds };
      }
    } catch {
      // Fall through to legacy unordered parsing
    }
  }

  const images: string[] = [];
  const imageUrlsRaw = String(formData.get("imageUrls") || "");
  for (const u of imageUrlsRaw
    .split("\n")
    .map((s) => s.trim())
    .filter(Boolean)) {
    images.push(u);
  }
  for (const file of files) {
    images.push(await saveLocalUploadFile(file));
  }

  return { images, imageFileIds: [] };
}

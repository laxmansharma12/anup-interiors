import { compressImageBeforeUpload } from "@/lib/imageOptimizer";
import type { OrderedMediaManifestEntry } from "@/lib/localUploads";

export interface DraftImageItem {
  key: string;
  previewUrl: string;
  file?: File;
  url?: string;
  fileId?: string;
  isObjectUrl?: boolean;
}

export function filesToDraftItems(files: FileList | File[]): DraftImageItem[] {
  return Array.from(files).map((file, idx) => ({
    key: `file-${Date.now()}-${idx}-${Math.random().toString(36).slice(2, 7)}`,
    previewUrl: URL.createObjectURL(file),
    file,
    isObjectUrl: true,
  }));
}

export function urlsToDraftItems(
  urls: string[],
  fileIds: string[] = []
): DraftImageItem[] {
  return urls
    .map((url, idx) => ({
      key: `url-${idx}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      previewUrl: url,
      url,
      fileId: fileIds[idx],
      isObjectUrl: false,
    }))
    .filter((item) => Boolean(item.url));
}

export function revokeDraftItem(item: DraftImageItem) {
  if (item.isObjectUrl && item.previewUrl.startsWith("blob:")) {
    URL.revokeObjectURL(item.previewUrl);
  }
}

export function revokeDraftList(items: DraftImageItem[]) {
  items.forEach(revokeDraftItem);
}

export async function uploadFileToImageKit(
  file: File,
  passcode: string
): Promise<{ url: string; fileId?: string }> {
  const authRes = await fetch("/api/imagekit/auth", {
    headers: { "x-admin-passcode": passcode },
  });
  if (!authRes.ok) {
    throw new Error("Could not authorize ImageKit upload.");
  }
  const auth = await authRes.json();

  const ikForm = new FormData();
  ikForm.append("file", file);
  ikForm.append("fileName", file.name);
  ikForm.append("publicKey", auth.publicKey);
  ikForm.append("signature", auth.signature);
  ikForm.append("expire", String(auth.expire));
  ikForm.append("token", auth.token);
  ikForm.append("folder", auth.folder);
  ikForm.append("useUniqueFileName", "true");

  const ikRes = await fetch("https://upload.imagekit.io/api/v1/files/upload", {
    method: "POST",
    body: ikForm,
  });
  const ikData = await ikRes.json();
  if (!ikRes.ok) {
    throw new Error(ikData.message || "ImageKit upload failed");
  }
  return { url: ikData.url, fileId: ikData.fileId };
}

export async function checkImageKitAvailable(
  passcode: string
): Promise<boolean> {
  const res = await fetch("/api/imagekit/auth", {
    headers: { "x-admin-passcode": passcode },
  });
  if (!res.ok) return false;
  const data = await res.json();
  return Boolean(data.configured);
}

/**
 * Compresses any local Files in `items` and either uploads them to ImageKit
 * in order (returning resolved URLs + fileIds) or returns an ordered `manifest`
 * + `files` array for local FormData fallback.
 */
export async function resolveOrderedMediaForSubmit(
  items: DraftImageItem[],
  passcode: string,
  onProgress?: (message: string) => void
): Promise<
  | { mode: "json"; images: string[]; imageFileIds: string[] }
  | { mode: "form"; files: File[]; manifest: OrderedMediaManifestEntry[] }
> {
  const fileIndices = items
    .map((item, idx) => (item.file ? idx : -1))
    .filter((idx) => idx !== -1);

  const compressedMap = new Map<number, File>();
  for (let n = 0; n < fileIndices.length; n++) {
    const idx = fileIndices[n];
    const orig = items[idx].file!;
    onProgress?.(
      `Optimizing photo ${n + 1} of ${fileIndices.length} for fast upload...`
    );
    compressedMap.set(idx, await compressImageBeforeUpload(orig));
  }

  const useImageKit =
    fileIndices.length > 0 ? await checkImageKitAvailable(passcode) : false;

  if (fileIndices.length === 0 || useImageKit) {
    const images: string[] = [];
    const imageFileIds: string[] = [];
    let uploadStep = 0;

    for (let i = 0; i < items.length; i++) {
      const item = items[i];
      if (item.file) {
        uploadStep++;
        onProgress?.(
          `Uploading photo ${uploadStep} of ${fileIndices.length} to ImageKit CDN...`
        );
        const uploaded = await uploadFileToImageKit(
          compressedMap.get(i)!,
          passcode
        );
        images.push(uploaded.url);
        if (uploaded.fileId) {
          imageFileIds.push(uploaded.fileId);
        }
      } else if (item.url) {
        images.push(item.url);
        if (item.fileId) {
          imageFileIds.push(item.fileId);
        }
      }
    }

    return { mode: "json", images, imageFileIds };
  }

  const files: File[] = [];
  const manifest: OrderedMediaManifestEntry[] = [];
  for (let i = 0; i < items.length; i++) {
    const item = items[i];
    if (item.file) {
      const fileIndex = files.length;
      files.push(compressedMap.get(i)!);
      manifest.push({ type: "file", fileIndex });
    } else if (item.url) {
      manifest.push({
        type: "url",
        url: item.url,
        ...(item.fileId ? { fileId: item.fileId } : {}),
      });
    }
  }

  return { mode: "form", files, manifest };
}

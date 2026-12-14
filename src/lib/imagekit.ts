import crypto from "crypto";

export interface ImageKitAuthParams {
  token: string;
  expire: number;
  signature: string;
  publicKey: string;
  urlEndpoint: string;
  folder: string;
}

function isPlaceholder(val: string): boolean {
  return !val || val.includes("<") || val.includes(">");
}

/**
 * Returns true when ImageKit endpoint, public key, and private key are all set
 * to real non-placeholder values.
 */
export function isImageKitConfigured(): boolean {
  const endpoint = process.env.NEXT_PUBLIC_IMAGEKIT_URL_ENDPOINT?.trim() || "";
  const publicKey = process.env.NEXT_PUBLIC_IMAGEKIT_PUBLIC_KEY?.trim() || "";
  const privateKey = process.env.IMAGEKIT_PRIVATE_KEY?.trim() || "";

  if (
    isPlaceholder(endpoint) ||
    isPlaceholder(publicKey) ||
    isPlaceholder(privateKey)
  ) {
    return false;
  }

  return endpoint.startsWith("https://");
}

/**
 * Generates short-lived HMAC-SHA1 upload authentication parameters so the
 * admin UI can upload large images directly from the browser to ImageKit.
 */
export function getImageKitAuthParams(): ImageKitAuthParams {
  const urlEndpoint = (
    process.env.NEXT_PUBLIC_IMAGEKIT_URL_ENDPOINT || ""
  ).trim();
  const publicKey = (process.env.NEXT_PUBLIC_IMAGEKIT_PUBLIC_KEY || "").trim();
  const privateKey = (process.env.IMAGEKIT_PRIVATE_KEY || "").trim();

  if (!isImageKitConfigured()) {
    throw new Error("ImageKit is not configured.");
  }

  const token = crypto.randomUUID();
  const expire = Math.floor(Date.now() / 1000) + 1800; // 30 minutes
  const signature = crypto
    .createHmac("sha1", privateKey)
    .update(token + expire)
    .digest("hex");

  return {
    token,
    expire,
    signature,
    publicKey,
    urlEndpoint: urlEndpoint.replace(/\/+$/, ""),
    folder: "/anup-interiors/portfolio",
  };
}

/**
 * Best-effort deletion of uploaded files from ImageKit when a portfolio item
 * is deleted from the studio admin panel.
 */
export async function deleteImageKitFiles(fileIds?: string[]): Promise<void> {
  if (!fileIds || fileIds.length === 0 || !isImageKitConfigured()) {
    return;
  }

  const privateKey = (process.env.IMAGEKIT_PRIVATE_KEY || "").trim();
  const basicAuth = Buffer.from(`${privateKey}:`).toString("base64");

  await Promise.allSettled(
    fileIds.filter(Boolean).map((fileId) =>
      fetch(`https://api.imagekit.io/v1/files/${encodeURIComponent(fileId)}`, {
        method: "DELETE",
        headers: {
          Authorization: `Basic ${basicAuth}`,
        },
      })
    )
  );
}

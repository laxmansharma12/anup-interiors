import { NextResponse } from "next/server";
import type { ClientStory } from "@/data/siteData";
import { deleteImageKitFiles } from "@/lib/imagekit";
import {
  resolveOrderedFormDataMedia,
  saveLocalUploadFile,
} from "@/lib/localUploads";
import {
  addClientStory,
  deleteClientStory,
  getClientStories,
  getClientStoryById,
  isAdminAuthorized,
  updateClientStory,
} from "@/lib/store";

const DEFAULT_AVATAR = "/images/anup-logo-icon-only.png";

async function parseStoryPayload(request: Request): Promise<{
  id?: string;
  clientName: string;
  homeType: string;
  location: string;
  quote: string;
  avatar: string;
  avatarFileId?: string;
  images: string[];
  imageFileIds: string[];
}> {
  const contentType = request.headers.get("content-type") || "";

  if (contentType.includes("multipart/form-data")) {
    const formData = await request.formData();
    const id = String(formData.get("id") || "").trim() || undefined;
    const clientName = String(formData.get("clientName") || "").trim();
    const homeType = String(formData.get("homeType") || "2 BHK Home").trim();
    const location = String(formData.get("location") || "Bengaluru").trim();
    const quote = String(formData.get("quote") || "").trim();

    let avatar = String(formData.get("avatarUrl") || "").trim();
    const avatarFileId =
      String(formData.get("avatarFileId") || "").trim() || undefined;
    const avatarEntry = formData.get("avatarFile");
    if (avatarEntry instanceof File && avatarEntry.size > 0) {
      avatar = await saveLocalUploadFile(avatarEntry);
    }

    const { images, imageFileIds } = await resolveOrderedFormDataMedia(formData);
    return {
      id,
      clientName,
      homeType,
      location,
      quote,
      avatar: avatar || DEFAULT_AVATAR,
      avatarFileId: avatarEntry instanceof File && avatarEntry.size > 0 ? undefined : avatarFileId,
      images,
      imageFileIds,
    };
  }

  const body = await request.json();
  return {
    id: body.id ? String(body.id).trim() : undefined,
    clientName: String(body.clientName || "").trim(),
    homeType: String(body.homeType || "2 BHK Home").trim(),
    location: String(body.location || "Bengaluru").trim(),
    quote: String(body.quote || "").trim(),
    avatar: String(body.avatar || "").trim() || DEFAULT_AVATAR,
    avatarFileId: body.avatarFileId
      ? String(body.avatarFileId).trim()
      : undefined,
    images: Array.isArray(body.images)
      ? body.images.map((u: unknown) => String(u).trim()).filter(Boolean)
      : [],
    imageFileIds: Array.isArray(body.imageFileIds)
      ? body.imageFileIds.map((id: unknown) => String(id).trim()).filter(Boolean)
      : [],
  };
}

export async function GET() {
  const stories = await getClientStories();
  return NextResponse.json({ stories });
}

export async function POST(request: Request) {
  if (!isAdminAuthorized(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const payload = await parseStoryPayload(request);

    if (!payload.clientName || !payload.quote || payload.images.length === 0) {
      return NextResponse.json(
        {
          error:
            "Client name, review quote, and at least one project photo are required.",
        },
        { status: 400 }
      );
    }

    const newStory: ClientStory = {
      id: `story-${Date.now()}`,
      clientName: payload.clientName,
      homeType: payload.homeType,
      location: payload.location,
      avatar: payload.avatar,
      ...(payload.avatarFileId ? { avatarFileId: payload.avatarFileId } : {}),
      images: payload.images,
      ...(payload.imageFileIds.length > 0
        ? { imageFileIds: payload.imageFileIds }
        : {}),
      quote: payload.quote,
    };

    const created = await addClientStory(newStory);
    return NextResponse.json({ story: created }, { status: 201 });
  } catch (err) {
    console.error("Stories POST error:", err);
    return NextResponse.json(
      { error: "Failed to save homeowner story." },
      { status: 500 }
    );
  }
}

export async function PUT(request: Request) {
  if (!isAdminAuthorized(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const payload = await parseStoryPayload(request);

    if (
      !payload.id ||
      !payload.clientName ||
      !payload.quote ||
      payload.images.length === 0
    ) {
      return NextResponse.json(
        {
          error:
            "Story id, client name, review quote, and at least one project photo are required.",
        },
        { status: 400 }
      );
    }

    const existing = await getClientStoryById(payload.id);
    if (!existing) {
      return NextResponse.json(
        { error: "Homeowner story not found." },
        { status: 404 }
      );
    }

    const updated = await updateClientStory(payload.id, {
      clientName: payload.clientName,
      homeType: payload.homeType,
      location: payload.location,
      avatar: payload.avatar,
      avatarFileId: payload.avatarFileId,
      images: payload.images,
      imageFileIds: payload.imageFileIds,
      quote: payload.quote,
    });

    const keptIds = new Set(payload.imageFileIds);
    const removedIds = (existing.imageFileIds || []).filter(
      (fid) => fid && !keptIds.has(fid)
    );
    if (
      existing.avatarFileId &&
      existing.avatarFileId !== payload.avatarFileId
    ) {
      removedIds.push(existing.avatarFileId);
    }
    if (removedIds.length > 0) {
      await deleteImageKitFiles(removedIds);
    }

    return NextResponse.json({ story: updated });
  } catch (err) {
    console.error("Stories PUT error:", err);
    return NextResponse.json(
      { error: "Failed to update homeowner story." },
      { status: 500 }
    );
  }
}

export async function DELETE(request: Request) {
  if (!isAdminAuthorized(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");
  if (!id) {
    return NextResponse.json({ error: "Story id required" }, { status: 400 });
  }

  const deleted = await deleteClientStory(id);
  const toDelete: string[] = [...(deleted?.imageFileIds || [])];
  if (deleted?.avatarFileId) {
    toDelete.push(deleted.avatarFileId);
  }
  if (toDelete.length > 0) {
    await deleteImageKitFiles(toDelete);
  }

  return NextResponse.json({ success: true });
}

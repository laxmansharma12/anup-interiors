import { NextResponse } from "next/server";
import { PORTFOLIO_CATEGORIES, PortfolioItem } from "@/data/siteData";
import { deleteImageKitFiles } from "@/lib/imagekit";
import { resolveOrderedFormDataMedia } from "@/lib/localUploads";
import {
  addPortfolioItem,
  deletePortfolioItem,
  getPortfolioItemById,
  getPortfolioItems,
  isAdminAuthorized,
  updatePortfolioItem,
} from "@/lib/store";

async function parsePortfolioPayload(request: Request): Promise<{
  id?: string;
  title: string;
  description: string;
  category: string;
  city: string;
  area: string;
  features: string[];
  images: string[];
  imageFileIds: string[];
}> {
  const contentType = request.headers.get("content-type") || "";

  if (contentType.includes("multipart/form-data")) {
    const formData = await request.formData();
    const id = String(formData.get("id") || "").trim() || undefined;
    const title = String(formData.get("title") || "").trim();
    const description = String(formData.get("description") || "").trim();
    const category = String(formData.get("category") || "modular-kitchen").trim();
    const city = String(formData.get("city") || "Bengaluru").trim();
    const area = String(formData.get("area") || "").trim();
    const features = String(formData.get("features") || "")
      .split("\n")
      .map((f) => f.trim())
      .filter(Boolean);

    const { images, imageFileIds } = await resolveOrderedFormDataMedia(formData);
    return {
      id,
      title,
      description,
      category,
      city,
      area,
      features,
      images,
      imageFileIds,
    };
  }

  const body = await request.json();
  return {
    id: body.id ? String(body.id).trim() : undefined,
    title: String(body.title || "").trim(),
    description: String(body.description || "").trim(),
    category: String(body.category || "modular-kitchen").trim(),
    city: String(body.city || "Bengaluru").trim(),
    area: String(body.area || "").trim(),
    features: Array.isArray(body.features)
      ? body.features.map((f: unknown) => String(f).trim()).filter(Boolean)
      : [],
    images: Array.isArray(body.images)
      ? body.images.map((u: unknown) => String(u).trim()).filter(Boolean)
      : [],
    imageFileIds: Array.isArray(body.imageFileIds)
      ? body.imageFileIds.map((id: unknown) => String(id).trim()).filter(Boolean)
      : [],
  };
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category");
  const city = searchParams.get("city");

  const items = await getPortfolioItems({ category, city });

  return NextResponse.json({ items });
}

export async function POST(request: Request) {
  if (!isAdminAuthorized(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const payload = await parsePortfolioPayload(request);

    if (!payload.title || payload.images.length === 0) {
      return NextResponse.json(
        { error: "Title and at least one image are required." },
        { status: 400 }
      );
    }

    const catObj = PORTFOLIO_CATEGORIES.find((c) => c.slug === payload.category);
    const newItem: PortfolioItem = {
      id: `${payload.category}-${Date.now()}`,
      category: payload.category,
      categoryName: catObj?.name || payload.category,
      title: payload.title,
      description:
        payload.description ||
        `Bespoke ${catObj?.name || "interior"} crafted by Anup Interiors in ${payload.city}.`,
      features: payload.features,
      images: payload.images,
      ...(payload.imageFileIds.length > 0
        ? { imageFileIds: payload.imageFileIds }
        : {}),
      city: payload.city,
      area: payload.area || payload.city,
      year: new Date().getFullYear(),
      featured: true,
    };

    const createdItem = await addPortfolioItem(newItem);

    return NextResponse.json({ item: createdItem }, { status: 201 });
  } catch (err) {
    console.error("Portfolio POST error:", err);
    return NextResponse.json(
      { error: "Failed to save portfolio item." },
      { status: 500 }
    );
  }
}

export async function PUT(request: Request) {
  if (!isAdminAuthorized(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const payload = await parsePortfolioPayload(request);

    if (!payload.id || !payload.title || payload.images.length === 0) {
      return NextResponse.json(
        { error: "Item id, title, and at least one image are required." },
        { status: 400 }
      );
    }

    const existing = await getPortfolioItemById(payload.id);
    if (!existing) {
      return NextResponse.json(
        { error: "Portfolio item not found." },
        { status: 404 }
      );
    }

    const catObj = PORTFOLIO_CATEGORIES.find((c) => c.slug === payload.category);
    const updated = await updatePortfolioItem(payload.id, {
      category: payload.category,
      categoryName: catObj?.name || payload.category,
      title: payload.title,
      description:
        payload.description ||
        `Bespoke ${catObj?.name || "interior"} crafted by Anup Interiors in ${payload.city}.`,
      features: payload.features,
      images: payload.images,
      imageFileIds: payload.imageFileIds,
      city: payload.city,
      area: payload.area || payload.city,
    });

    const keptFileIds = new Set(payload.imageFileIds);
    const removedFileIds = (existing.imageFileIds || []).filter(
      (fid) => fid && !keptFileIds.has(fid)
    );
    if (removedFileIds.length > 0) {
      await deleteImageKitFiles(removedFileIds);
    }

    return NextResponse.json({ item: updated });
  } catch (err) {
    console.error("Portfolio PUT error:", err);
    return NextResponse.json(
      { error: "Failed to update portfolio item." },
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
    return NextResponse.json({ error: "Item id required" }, { status: 400 });
  }

  const deleted = await deletePortfolioItem(id);
  if (deleted?.imageFileIds?.length) {
    await deleteImageKitFiles(deleted.imageFileIds);
  }

  return NextResponse.json({ success: true });
}

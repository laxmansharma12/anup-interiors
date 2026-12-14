import { NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";
import { PORTFOLIO_CATEGORIES, PortfolioItem } from "@/data/siteData";
import { deleteImageKitFiles } from "@/lib/imagekit";
import {
  addPortfolioItem,
  deletePortfolioItem,
  getPortfolioItems,
  isAdminAuthorized,
} from "@/lib/store";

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
    const contentType = request.headers.get("content-type") || "";
    let title = "";
    let description = "";
    let category = "modular-kitchen";
    let city = "Bengaluru";
    let area = "Whitefield";
    let features: string[] = [];
    const uploadedImages: string[] = [];
    const imageFileIds: string[] = [];

    if (contentType.includes("multipart/form-data")) {
      const formData = await request.formData();
      title = String(formData.get("title") || "").trim();
      description = String(formData.get("description") || "").trim();
      category = String(formData.get("category") || "modular-kitchen").trim();
      city = String(formData.get("city") || "Bengaluru").trim();
      area = String(formData.get("area") || "").trim();
      const rawFeatures = String(formData.get("features") || "");
      features = rawFeatures
        .split("\n")
        .map((f) => f.trim())
        .filter(Boolean);

      const imageUrlsRaw = String(formData.get("imageUrls") || "");
      for (const u of imageUrlsRaw.split("\n").map((s) => s.trim()).filter(Boolean)) {
        uploadedImages.push(u);
      }

      const files = formData.getAll("files");
      const uploadsDir = path.join(process.cwd(), "public", "uploads");
      await fs.mkdir(uploadsDir, { recursive: true });

      for (const entry of files) {
        if (entry instanceof File && entry.size > 0) {
          const safeName = entry.name.replace(/[^a-zA-Z0-9._-]/g, "-");
          const fileName = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}-${safeName}`;
          const buffer = Buffer.from(await entry.arrayBuffer());
          await fs.writeFile(path.join(uploadsDir, fileName), buffer);
          uploadedImages.push(`/uploads/${fileName}`);
        }
      }
    } else {
      const body = await request.json();
      title = String(body.title || "").trim();
      description = String(body.description || "").trim();
      category = String(body.category || "modular-kitchen").trim();
      city = String(body.city || "Bengaluru").trim();
      area = String(body.area || "").trim();
      features = Array.isArray(body.features)
        ? body.features.map((f: unknown) => String(f).trim()).filter(Boolean)
        : [];
      if (Array.isArray(body.images)) {
        uploadedImages.push(
          ...body.images.map((u: unknown) => String(u).trim()).filter(Boolean)
        );
      }
      if (Array.isArray(body.imageFileIds)) {
        imageFileIds.push(
          ...body.imageFileIds.map((id: unknown) => String(id).trim()).filter(Boolean)
        );
      }
    }

    if (!title || uploadedImages.length === 0) {
      return NextResponse.json(
        { error: "Title and at least one image are required." },
        { status: 400 }
      );
    }

    const catObj = PORTFOLIO_CATEGORIES.find((c) => c.slug === category);
    const newItem: PortfolioItem = {
      id: `${category}-${Date.now()}`,
      category,
      categoryName: catObj?.name || category,
      title,
      description:
        description || `Bespoke ${catObj?.name || "interior"} crafted by Anup Interiors in ${city}.`,
      features,
      images: uploadedImages,
      ...(imageFileIds.length > 0 ? { imageFileIds } : {}),
      city,
      area: area || city,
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

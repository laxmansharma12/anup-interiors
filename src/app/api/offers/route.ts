import { NextResponse } from "next/server";
import {
  getFestiveOffer,
  isAdminAuthorized,
  updateFestiveOffer,
} from "@/lib/store";

export async function GET() {
  const offer = await getFestiveOffer();
  return NextResponse.json({ offer });
}

export async function PUT(request: Request) {
  if (!isAdminAuthorized(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const current = await getFestiveOffer();
    const offer = await updateFestiveOffer({
      isActive: Boolean(body.isActive),
      badge: String(body.badge || current.badge).trim(),
      title: String(body.title || current.title).trim(),
      subtitle: String(body.subtitle || current.subtitle).trim(),
      ctaLabel: String(body.ctaLabel || current.ctaLabel).trim(),
      validUntil: String(body.validUntil || current.validUntil).trim(),
    });

    return NextResponse.json({ offer });
  } catch (err) {
    console.error("Offers PUT error:", err);
    return NextResponse.json(
      { error: "Failed to update festive offer." },
      { status: 500 }
    );
  }
}

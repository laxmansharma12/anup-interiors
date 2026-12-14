import { NextResponse } from "next/server";
import { getImageKitAuthParams, isImageKitConfigured } from "@/lib/imagekit";
import { isAdminAuthorized } from "@/lib/store";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  if (!isAdminAuthorized(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  if (!isImageKitConfigured()) {
    return NextResponse.json({
      configured: false,
      message:
        "ImageKit environment variables are not configured yet. Falling back to local upload.",
    });
  }

  const params = getImageKitAuthParams();
  return NextResponse.json({
    configured: true,
    ...params,
  });
}

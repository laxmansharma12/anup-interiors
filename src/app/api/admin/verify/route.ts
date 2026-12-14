import { NextResponse } from "next/server";
import { isAdminAuthorized } from "@/lib/store";

export async function POST(request: Request) {
  if (!isAdminAuthorized(request)) {
    return NextResponse.json({ ok: false, error: "Invalid passcode" }, { status: 401 });
  }
  return NextResponse.json({ ok: true });
}

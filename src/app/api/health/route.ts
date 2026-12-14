import { NextResponse } from "next/server";
import {
  isEmailAlertConfigured,
  isWhatsAppAlertConfigured,
} from "@/lib/alerts";
import { isImageKitConfigured } from "@/lib/imagekit";
import { connectToDatabase, isMongoConfigured } from "@/lib/mongodb";

export const dynamic = "force-dynamic";

export async function GET() {
  const imagekitStatus = isImageKitConfigured()
    ? "configured"
    : "not-configured";
  const whatsappAlerts = isWhatsAppAlertConfigured()
    ? "configured"
    : "not-configured";
  const emailAlerts = isEmailAlertConfigured()
    ? "configured"
    : "not-configured";

  if (!isMongoConfigured()) {
    return NextResponse.json({
      ok: true,
      storage: "local-json-fallback",
      imagekit: imagekitStatus,
      whatsappAlerts,
      emailAlerts,
      message:
        "MONGODB_URI is still using placeholder values or is unset. Using src/data/store.json fallback.",
    });
  }

  try {
    const conn = await connectToDatabase();
    return NextResponse.json({
      ok: true,
      storage: "mongodb",
      imagekit: imagekitStatus,
      whatsappAlerts,
      emailAlerts,
      readyState: conn.connection.readyState,
      database: conn.connection.name,
    });
  } catch (err) {
    return NextResponse.json(
      {
        ok: false,
        storage: "mongodb",
        imagekit: imagekitStatus,
        whatsappAlerts,
        emailAlerts,
        error: err instanceof Error ? err.message : "Database connection failed",
      },
      { status: 500 }
    );
  }
}

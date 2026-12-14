import { NextResponse } from "next/server";
import { sendConsultationAlert } from "@/lib/alerts";
import {
  addConsultationLead,
  getConsultationLeads,
  isAdminAuthorized,
} from "@/lib/store";

export async function GET(request: Request) {
  if (!isAdminAuthorized(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const consultations = await getConsultationLeads();
  return NextResponse.json({ consultations });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const name = String(body.name || "").trim();
    const phone = String(body.phone || "").trim();
    const city = String(body.city || "Bengaluru").trim();
    const homeType = String(body.homeType || "2 BHK").trim();
    const category = body.category ? String(body.category).trim() : undefined;

    if (!name || !phone || phone.length < 10) {
      return NextResponse.json(
        { error: "Valid name and 10-digit mobile number are required." },
        { status: 400 }
      );
    }

    const lead = await addConsultationLead({
      id: `lead-${Date.now()}`,
      name,
      phone,
      city,
      homeType,
      category,
      createdAt: new Date().toISOString(),
    });

    const alerts = await sendConsultationAlert(lead);

    return NextResponse.json({ lead, alerts }, { status: 201 });
  } catch (err) {
    console.error("Consultation POST error:", err);
    return NextResponse.json(
      { error: "Failed to submit consultation." },
      { status: 500 }
    );
  }
}

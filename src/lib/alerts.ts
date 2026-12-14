import { CONTACT_INFO } from "@/data/siteData";
import type { ConsultationLead } from "@/lib/store";

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function isPlaceholder(val: string): boolean {
  return !val || val.includes("<") || val.includes(">");
}

/**
 * Returns true when either CallMeBot or Meta WhatsApp Cloud API is configured.
 */
export function isWhatsAppAlertConfigured(): boolean {
  const phone = process.env.ALERT_WHATSAPP_PHONE?.trim() || "";
  const callmebotKey = process.env.CALLMEBOT_API_KEY?.trim() || "";
  const cloudToken = process.env.WHATSAPP_CLOUD_TOKEN?.trim() || "";
  const cloudPhoneId = process.env.WHATSAPP_PHONE_NUMBER_ID?.trim() || "";

  const hasCallMeBot = !isPlaceholder(phone) && !isPlaceholder(callmebotKey);
  const hasMetaCloud =
    !isPlaceholder(phone) &&
    !isPlaceholder(cloudToken) &&
    !isPlaceholder(cloudPhoneId);

  return hasCallMeBot || hasMetaCloud;
}

/**
 * Returns true when RESEND_API_KEY is configured with a real key.
 */
export function isEmailAlertConfigured(): boolean {
  const key = process.env.RESEND_API_KEY?.trim() || "";
  return !isPlaceholder(key) && key.startsWith("re_");
}

function formatLeadWhatsAppMessage(lead: ConsultationLead): string {
  const istTime = new Date(lead.createdAt).toLocaleString("en-IN", {
    timeZone: "Asia/Kolkata",
    dateStyle: "medium",
    timeStyle: "short",
  });
  const cleanPhone = lead.phone.replace(/\D/g, "");

  return [
    "*New Consultation Lead — Anup Interiors*",
    `Name: ${lead.name}`,
    `Phone: +91 ${cleanPhone}`,
    `City: ${lead.city}`,
    `Property: ${lead.homeType}`,
    `Focus: ${lead.category || "Full Home Interiors"}`,
    `Time: ${istTime} IST`,
    `Call: tel:+91${cleanPhone}`,
    `Reply: https://wa.me/91${cleanPhone}`,
  ].join("\n");
}

/**
 * Sends a WhatsApp alert via Meta Cloud API (if configured) or CallMeBot.
 * Never throws so a transient alert issue never blocks saving a lead.
 */
export async function sendWhatsAppAlert(
  lead: ConsultationLead
): Promise<{ sent: boolean; provider?: string; reason?: string }> {
  const phone = (
    process.env.ALERT_WHATSAPP_PHONE || `91${CONTACT_INFO.phoneRaw}`
  )
    .replace(/\D/g, "")
    .trim();

  const cloudToken = process.env.WHATSAPP_CLOUD_TOKEN?.trim() || "";
  const cloudPhoneId = process.env.WHATSAPP_PHONE_NUMBER_ID?.trim() || "";
  const callmebotKey = process.env.CALLMEBOT_API_KEY?.trim() || "";

  const message = formatLeadWhatsAppMessage(lead);

  // 1. Official Meta WhatsApp Cloud API (if configured)
  if (!isPlaceholder(cloudToken) && !isPlaceholder(cloudPhoneId)) {
    try {
      const templateName = process.env.WHATSAPP_TEMPLATE_NAME?.trim();
      const payload = templateName
        ? {
            messaging_product: "whatsapp",
            to: phone,
            type: "template",
            template: {
              name: templateName,
              language: { code: "en" },
              components: [
                {
                  type: "body",
                  parameters: [
                    { type: "text", text: lead.name },
                    { type: "text", text: `+91 ${lead.phone}` },
                    { type: "text", text: `${lead.homeType} • ${lead.city}` },
                    {
                      type: "text",
                      text: lead.category || "Full Home Interiors",
                    },
                  ],
                },
              ],
            },
          }
        : {
            messaging_product: "whatsapp",
            to: phone,
            type: "text",
            text: { body: message },
          };

      const res = await fetch(
        `https://graph.facebook.com/v21.0/${encodeURIComponent(
          cloudPhoneId
        )}/messages`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${cloudToken}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        }
      );

      if (!res.ok) {
        const errBody = await res.text();
        console.error("WhatsApp Cloud API error:", res.status, errBody);
        return {
          sent: false,
          provider: "meta-cloud",
          reason: `Meta API HTTP ${res.status}`,
        };
      }

      return { sent: true, provider: "meta-cloud" };
    } catch (err) {
      console.error("WhatsApp Cloud fetch error:", err);
      return {
        sent: false,
        provider: "meta-cloud",
        reason: err instanceof Error ? err.message : "Network error",
      };
    }
  }

  // 2. CallMeBot free WhatsApp alert
  if (!isPlaceholder(callmebotKey) && !isPlaceholder(phone)) {
    try {
      const url = new URL("https://api.callmebot.com/whatsapp.php");
      url.searchParams.set("phone", phone);
      url.searchParams.set("text", message);
      url.searchParams.set("apikey", callmebotKey);

      const res = await fetch(url.toString(), { method: "GET" });
      if (!res.ok) {
        const errBody = await res.text();
        console.error("CallMeBot WhatsApp error:", res.status, errBody);
        return {
          sent: false,
          provider: "callmebot",
          reason: `CallMeBot HTTP ${res.status}`,
        };
      }

      return { sent: true, provider: "callmebot" };
    } catch (err) {
      console.error("CallMeBot fetch error:", err);
      return {
        sent: false,
        provider: "callmebot",
        reason: err instanceof Error ? err.message : "Network error",
      };
    }
  }

  return { sent: false, reason: "WhatsApp alert key not configured" };
}

/**
 * Optional email notification via Resend (only runs if RESEND_API_KEY is set).
 */
async function sendEmailAlert(
  lead: ConsultationLead
): Promise<{ sent: boolean; reason?: string }> {
  if (!isEmailAlertConfigured()) {
    return { sent: false, reason: "RESEND_API_KEY not configured" };
  }

  const apiKey = process.env.RESEND_API_KEY!.trim();
  const toEmail = (process.env.ALERT_TO_EMAIL || CONTACT_INFO.email).trim();
  const fromEmail = (
    process.env.RESEND_FROM_EMAIL || "Anup Interiors <onboarding@resend.dev>"
  ).trim();

  const cleanPhone = lead.phone.replace(/\D/g, "");
  const whatsappUrl = `https://wa.me/91${cleanPhone}?text=${encodeURIComponent(
    `Hi ${lead.name}, thank you for booking a consultation with Anup Interiors for your ${lead.homeType} in ${lead.city}.`
  )}`;
  const istTime = new Date(lead.createdAt).toLocaleString("en-IN", {
    timeZone: "Asia/Kolkata",
    dateStyle: "medium",
    timeStyle: "short",
  });

  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 560px; margin: 0 auto; border: 1px solid #e5e0d5; border-radius: 16px; overflow: hidden; background: #faf8f4;">
      <div style="background: #132035; color: #f5f3ee; padding: 24px;">
        <p style="margin: 0; font-size: 11px; letter-spacing: 2px; text-transform: uppercase; color: #c49d52;">Anup Interiors • New Lead</p>
        <h2 style="margin: 8px 0 0; font-size: 22px; color: #ffffff;">New Consultation Request</h2>
      </div>
      <div style="padding: 24px; color: #132035;">
        <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
          <tr><td style="padding: 8px 0; color: #666;">Client Name</td><td style="padding: 8px 0; font-weight: 600;">${escapeHtml(lead.name)}</td></tr>
          <tr><td style="padding: 8px 0; color: #666;">Mobile</td><td style="padding: 8px 0; font-weight: 600;">+91 ${escapeHtml(lead.phone)}</td></tr>
          <tr><td style="padding: 8px 0; color: #666;">City</td><td style="padding: 8px 0; font-weight: 600;">${escapeHtml(lead.city)}</td></tr>
          <tr><td style="padding: 8px 0; color: #666;">Property Type</td><td style="padding: 8px 0; font-weight: 600;">${escapeHtml(lead.homeType)}</td></tr>
          <tr><td style="padding: 8px 0; color: #666;">Space Focus</td><td style="padding: 8px 0; font-weight: 600;">${escapeHtml(lead.category || "Full Home Interiors")}</td></tr>
          <tr><td style="padding: 8px 0; color: #666;">Submitted</td><td style="padding: 8px 0;">${escapeHtml(istTime)} IST</td></tr>
        </table>
        <div style="margin-top: 20px;">
          <a href="tel:+91${escapeHtml(cleanPhone)}" style="display: inline-block; background: #132035; color: #ffffff; text-decoration: none; padding: 10px 18px; border-radius: 999px; font-size: 13px; font-weight: 600; margin-right: 8px;">Call Client</a>
          <a href="${whatsappUrl}" style="display: inline-block; background: #9e7835; color: #ffffff; text-decoration: none; padding: 10px 18px; border-radius: 999px; font-size: 13px; font-weight: 600;">Reply on WhatsApp</a>
        </div>
      </div>
    </div>
  `;

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        subject: `New Consultation: ${lead.name} (${lead.homeType}, ${lead.city})`,
        html,
        text: formatLeadWhatsAppMessage(lead),
      }),
    });

    if (!res.ok) {
      return { sent: false, reason: `Resend HTTP ${res.status}` };
    }
    return { sent: true };
  } catch (err) {
    return {
      sent: false,
      reason: err instanceof Error ? err.message : "Network error",
    };
  }
}

/**
 * Dispatches configured lead alerts (WhatsApp and optional Email) in parallel.
 */
export async function sendConsultationAlert(lead: ConsultationLead): Promise<{
  whatsapp: { sent: boolean; provider?: string; reason?: string };
  email: { sent: boolean; reason?: string };
}> {
  const [whatsapp, email] = await Promise.all([
    sendWhatsAppAlert(lead),
    sendEmailAlert(lead),
  ]);
  return { whatsapp, email };
}

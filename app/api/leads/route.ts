import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";

const allowedLeadTypes = new Set(["participant", "referrer"]);
const allowedContacts = new Set(["phone", "email", "text"]);
const allowedServices = new Set(["daily", "community", "living", "respite", "skills", "coordination"]);
const attributionKeys = ["utm_source", "utm_medium", "utm_campaign", "utm_id", "utm_content", "utm_term", "fbclid", "fbc", "fbp"] as const;

function clean(value: unknown, maxLength: number) {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

function isEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function isPhone(value: string) {
  return /^[+()\d\s-]{8,24}$/.test(value);
}

function isTrustedRequest(request: NextRequest) {
  const origin = request.headers.get("origin");
  const host = request.headers.get("host");
  if (!origin || !host) return true;
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

async function sendWebhook(url: string, secret: string | undefined, payload: unknown, eventId: string) {
  const target = new URL(url);
  if (target.protocol !== "https:" && target.hostname !== "localhost") throw new Error("Webhook must use HTTPS");

  const response = await fetch(target, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Idempotency-Key": eventId,
      ...(secret ? { Authorization: `Bearer ${secret}` } : {}),
    },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(8000),
  });

  if (!response.ok) throw new Error(`Webhook returned ${response.status}`);
}

export async function POST(request: NextRequest) {
  if (!isTrustedRequest(request)) {
    return NextResponse.json({ message: "Request origin was not accepted." }, { status: 403 });
  }

  const contentType = request.headers.get("content-type") ?? "";
  const contentLength = Number(request.headers.get("content-length") ?? 0);
  if (!contentType.includes("application/json") || contentLength > 20_000) {
    return NextResponse.json({ message: "Invalid request." }, { status: 415 });
  }

  let body: Record<string, unknown>;
  try {
    const parsed: unknown = await request.json();
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) throw new Error("Invalid body");
    body = parsed as Record<string, unknown>;
  } catch {
    return NextResponse.json({ message: "The form data was not valid." }, { status: 400 });
  }

  if (clean(body.website, 100)) {
    return NextResponse.json({ ok: true, eventId: crypto.randomUUID(), demoMode: true, ignored: true });
  }

  const leadType = clean(body.leadType, 20);
  const fullName = clean(body.fullName, 120);
  const email = clean(body.email, 180).toLowerCase();
  const phone = clean(body.phone, 30);
  const suburb = clean(body.suburb, 100);
  const supportType = clean(body.supportType, 40);
  const preferredContact = clean(body.preferredContact, 20);
  const message = clean(body.message, 600);
  const consent = clean(body.consent, 10) === "yes";
  const contactIsValid = preferredContact === "email" ? isEmail(email) : isPhone(phone);

  if (!allowedLeadTypes.has(leadType) || !fullName || !suburb || !allowedServices.has(supportType) || !allowedContacts.has(preferredContact) || !contactIsValid || !consent) {
    return NextResponse.json({ message: "Please complete the required fields and provide a valid preferred contact method." }, { status: 422 });
  }

  const attribution = Object.fromEntries(attributionKeys.map((key) => [key, clean(body[key], 300)]));
  const eventId = crypto.randomUUID();

  if (process.env.NEXT_PUBLIC_PORTFOLIO_DEMO !== "false") {
    return NextResponse.json({ ok: true, eventId, demoMode: true, portfolioDemo: true });
  }

  const createdAt = new Date().toISOString();
  const crmConfigured = Boolean(process.env.CRM_WEBHOOK_URL);
  const lead = {
    event_id: eventId,
    created_at: createdAt,
    lead_type: leadType,
    full_name: fullName,
    email: email || null,
    phone: phone || null,
    suburb,
    support_type: supportType,
    preferred_contact: preferredContact,
    message: message || null,
    consent_at: createdAt,
    form_id: clean(body.formId, 80) || "kindpath_main_enquiry",
    landing_page: clean(body.landingPage, 500) || "/",
    attribution,
    crm_status: crmConfigured ? "pending" : "not_configured",
  };

  const supabaseUrl = process.env.SUPABASE_URL?.replace(/\/$/, "");
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const demoMode = !supabaseUrl || !serviceKey;

  if (demoMode) {
    return NextResponse.json({ ok: true, eventId, demoMode: true });
  }

  try {
    const insertResponse = await fetch(`${supabaseUrl}/rest/v1/leads`, {
      method: "POST",
      headers: {
        apikey: serviceKey,
        Authorization: `Bearer ${serviceKey}`,
        "Content-Type": "application/json",
        Prefer: "return=minimal",
      },
      body: JSON.stringify(lead),
      signal: AbortSignal.timeout(8000),
    });

    if (!insertResponse.ok) {
      console.error("Lead storage failed", insertResponse.status);
      return NextResponse.json({ message: "We could not securely save the enquiry. Please call or email instead." }, { status: 503 });
    }

    if (process.env.CRM_WEBHOOK_URL) {
      try {
        await sendWebhook(process.env.CRM_WEBHOOK_URL, process.env.CRM_WEBHOOK_SECRET, { source: "kindpath-website", lead }, eventId);

        await fetch(`${supabaseUrl}/rest/v1/leads?event_id=eq.${encodeURIComponent(eventId)}`, {
          method: "PATCH",
          headers: {
            apikey: serviceKey,
            Authorization: `Bearer ${serviceKey}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ crm_status: "sent", crm_synced_at: new Date().toISOString() }),
          signal: AbortSignal.timeout(5000),
        });
      } catch (error) {
        console.error("CRM sync deferred", error instanceof Error ? error.message : "unknown error");
      }
    }

    return NextResponse.json({ ok: true, eventId, demoMode: false }, { status: 201 });
  } catch (error) {
    console.error("Lead processing failed", error instanceof Error ? error.message : "unknown error");
    return NextResponse.json({ message: "The enquiry service is temporarily unavailable. Please call or email instead." }, { status: 503 });
  }
}

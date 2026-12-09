import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import {
  formForVariant,
  isConstantContactConfigured,
  sendToConstantContact,
} from "@/lib/constant-contact";
import { SS_TRACKING_COOKIE } from "@/lib/sharpspring";
import { leadSchema, normalizeLead } from "@/lib/lead";
import { createOdooLead, isOdooConfigured } from "@/lib/odoo";
import { verifyRecaptcha } from "@/lib/recaptcha";
import { isRateLimited, clientIp } from "@/lib/rate-limit";

/**
 * Single lead endpoint for all form variants (compact, full, newsletter).
 *
 * Validates, rate-limits, drops bot submissions (honeypot + reCAPTCHA when
 * configured), then delivers the lead:
 *  1. To Constant Contact Lead Gen & CRM (SS_FORM_* env vars), which syncs
 *     it to Odoo with its visit origin — see src/lib/constant-contact.ts.
 *  2. Directly to Odoo (ODOO_* env vars) only as a fallback when (1) isn't
 *     configured or fails, or always with LEAD_ODOO_DIRECT=always.
 * With neither configured it just logs server-side, so the site works
 * end-to-end in dev/preview before the client hands over credentials.
 */
export async function POST(request: Request) {
  const ip = clientIp(request);
  if (isRateLimited(ip)) {
    return NextResponse.json({ error: "Too many requests" }, { status: 429 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  const parsed = leadSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Validation failed", issues: parsed.error.flatten() },
      { status: 422 },
    );
  }

  // Honeypot tripped → pretend success, do nothing.
  if (parsed.data.company) {
    return NextResponse.json({ ok: true });
  }

  const recaptchaOk = await verifyRecaptcha(parsed.data.recaptchaToken);
  if (!recaptchaOk) {
    console.warn("[lead] reCAPTCHA verification failed", { ip });
    return NextResponse.json({ error: "Verification failed" }, { status: 422 });
  }

  const lead = normalizeLead(parsed.data);

  // 1) Constant Contact Lead Gen & CRM: camino principal. La plataforma pasa
  //    el contacto a Odoo con su origen.
  let deliveredToConstantContact = false;
  if (isConstantContactConfigured(formForVariant(parsed.data.variant))) {
    const trackingId = (await cookies()).get(SS_TRACKING_COOKIE)?.value;
    try {
      await sendToConstantContact(parsed.data, trackingId);
      deliveredToConstantContact = true;
    } catch (err) {
      console.error("[lead] Constant Contact delivery failed, falling back to Odoo", err);
    }
  }

  // 2) Odoo directo: respaldo si Constant Contact no está configurado o
  //    falló, o siempre con LEAD_ODOO_DIRECT=always (ojo: duplica el lead
  //    que después llega desde Constant Contact).
  const odooAlways = process.env.LEAD_ODOO_DIRECT === "always";
  if (deliveredToConstantContact && !odooAlways) {
    return NextResponse.json({ ok: true });
  }

  if (!isOdooConfigured()) {
    if (deliveredToConstantContact) return NextResponse.json({ ok: true });
    console.info("[lead] new enquiry (no delivery configured, logging only)", lead);
    return NextResponse.json({ ok: true });
  }

  try {
    await createOdooLead(lead);
  } catch (err) {
    console.error("[lead] failed to create Odoo lead", err);
    if (deliveredToConstantContact) return NextResponse.json({ ok: true });
    return NextResponse.json({ error: "Delivery failed" }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}

import type { LeadInput } from "@/lib/lead";
import { SS_APP_HOST } from "@/lib/sharpspring";

/**
 * Envío de consultas a Constant Contact Lead Gen & CRM (ex SharpSpring)
 * desde el servidor, a los mismos formularios que usa el sitio actual:
 *  - "Flyways - Get in touch with us"  ← variantes full y compact
 *  - "Newsletter"                      ← pop-up de newsletter
 *
 * No usa la API (ni claves con acceso a la base de contactos): manda los
 * datos al endpoint de postback del formulario, igual que un form embebido.
 * La plataforma pasa los contactos a Odoo cada 15 minutos con su origen.
 *
 * El origen sale de dos lados:
 *  - utm_source / utm_medium / utm_campaing (sic, así figura en la cuenta),
 *    cuando la visita trajo UTM.
 *  - trackingid__sb = cookie `__ss_tk` del tracker, que une el contacto con
 *    la visita ("Direct Traffic", "Google Search"…) cuando no hay UTM.
 *
 * Configuración (server-only): SS_FORM_BASE_URI + un endpoint por formulario.
 * Sin ellos no se envía nada (el sitio sigue funcionando y entrega a Odoo).
 */

const TIMEOUT_MS = 8000;

export type ConstantContactForm = "contact" | "newsletter";

function getConfig() {
  const baseUri = process.env.SS_FORM_BASE_URI;
  const endpoints: Record<ConstantContactForm, string | undefined> = {
    contact: process.env.SS_FORM_CONTACT_ENDPOINT,
    newsletter: process.env.SS_FORM_NEWSLETTER_ENDPOINT,
  };
  return { baseUri, endpoints };
}

export function formForVariant(variant: LeadInput["variant"]): ConstantContactForm {
  return variant === "newsletter" ? "newsletter" : "contact";
}

export function isConstantContactConfigured(form: ConstantContactForm): boolean {
  const { baseUri, endpoints } = getConfig();
  return Boolean(baseUri && endpoints[form]);
}

function splitName(full: string): { first: string; last: string } {
  const parts = full.trim().split(/\s+/);
  return { first: parts[0] ?? "", last: parts.slice(1).join(" ") };
}

/**
 * Campos del formulario, con los mismos nombres que el form del sitio actual
 * (/forms/flyways-get-in-touch-with-us.php y /forms/flyways-newsletter.php).
 * Los marcados "A CONFIRMAR" no existen en ese form; hay que ver con qué
 * nombre los espera el formulario de la plataforma.
 */
export function buildFormFields(lead: LeadInput): Record<string, string> {
  const fields: Record<string, string> = { email: lead.email };

  if (lead.variant === "newsletter") {
    fields.name = lead.firstName;
    fields["last-name"] = lead.lastName;
  } else {
    if (lead.variant === "compact") {
      const { first, last } = splitName(lead.name);
      fields.name = first;
      fields["last-name"] = last;
    } else {
      fields.name = lead.firstName;
      fields["last-name"] = lead.lastName;
      fields.country = lead.country;
      fields.state = lead.state;
      if (lead.message) fields.message = lead.message;
      fields["experience-of-interest"] = lead.experienceOfInterest; // A CONFIRMAR
      if (lead.agreeContact) fields["i-agree-mails"] = "true";
    }
    fields.phone = lead.phone;
    fields.wing_shooting_interest = "true";
    if (lead.preferPhoneCall) fields["phone-call"] = "I prefer a phone call";
    if (lead.smsConsent) fields["i-agree-sms"] = "true"; // A CONFIRMAR
    if (lead.subscribeNewsletter) fields.newsletter = "true"; // A CONFIRMAR
  }

  const a = lead.attribution;
  if (a?.utm_source) fields.utm_source = a.utm_source;
  if (a?.utm_medium) fields.utm_medium = a.utm_medium;
  // Así está escrito el campo en la cuenta.
  if (a?.utm_campaign) fields.utm_campaing = a.utm_campaign;
  if (a?.gclid) fields.gclid = a.gclid; // A CONFIRMAR (si no existe, se ignora)
  if (a?.fbclid) fields.fbclid = a.fbclid; // A CONFIRMAR (si no existe, se ignora)

  return fields;
}

/**
 * Manda la consulta al formulario de la plataforma. Tira error si falla,
 * para que /api/lead pueda caer a Odoo directo.
 */
export async function sendToConstantContact(
  lead: LeadInput,
  trackingId: string | undefined,
): Promise<void> {
  const form = formForVariant(lead.variant);
  const { baseUri, endpoints } = getConfig();
  const endpoint = endpoints[form];
  if (!baseUri || !endpoint) throw new Error(`Constant Contact form "${form}" not configured`);

  const params = new URLSearchParams(buildFormFields(lead));
  if (trackingId) params.set("trackingid__sb", trackingId);

  const url = `https://${SS_APP_HOST}/webforms/receivePostback/${encodeURIComponent(baseUri)}/${encodeURIComponent(endpoint)}/jsonp/?${params}`;
  const res = await fetch(url, {
    method: "GET",
    signal: AbortSignal.timeout(TIMEOUT_MS),
    cache: "no-store",
  });
  if (!res.ok) {
    throw new Error(`Constant Contact postback failed: ${res.status}`);
  }
}

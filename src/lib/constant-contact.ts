import { SMS_CONSENT_TEXT, type LeadInput } from "@/lib/lead";
import { SS_APP_HOST } from "@/lib/sharpspring";

/**
 * Envío de consultas a Constant Contact Lead Gen & CRM (ex SharpSpring)
 * desde el servidor, a los mismos formularios de tipo "Tercero" que usa el
 * process.php del sitio actual:
 *  - "Flyways - Get in touch with us PHP"  ← variantes full y compact
 *  - "Newsletter PHP"                      ← pop-up de newsletter, y también
 *    las consultas que marcan la casilla de newsletter (un segundo envío,
 *    así entran por el mismo camino que una suscripción normal)
 *
 * No usa la API (ni claves con acceso a la base de contactos): manda los
 * datos al endpoint de postback del formulario. La plataforma asigna cada
 * campo según el nombre con que llega, y pasa los contactos a Odoo cada
 * 15 minutos con su origen.
 *
 * El origen sale de dos lados:
 *  - utm_* / gclid / fbclid, cuando la visita los trajo.
 *  - trackingid__sb = cookie `__ss_tk` del tracker, que une el contacto con
 *    la visita ("Direct Traffic", "Google Search"…) cuando no hay UTM.
 *
 * Configuración (server-only): SS_FORM_BASE_URI + un endpoint por formulario.
 * Sin ellos no se envía nada (el sitio sigue funcionando y entrega a Odoo).
 * Configurarlos solo en el entorno que deba generar leads reales: cada envío
 * termina en Odoo.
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

/** Nombre y apellido de cualquier variante. */
function nameFields(lead: LeadInput): Record<string, string> {
  if (lead.variant === "compact") {
    const { first, last } = splitName(lead.name);
    return { name: first, "last-name": last };
  }
  return { name: lead.firstName, "last-name": lead.lastName };
}

/** Origen de la visita. La plataforma pasa utm_campaign a su campo utm_campaing. */
function originFields(lead: LeadInput): Record<string, string> {
  const fields: Record<string, string> = {};
  const a = lead.attribution;
  if (!a) return fields;
  for (const key of ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "gclid", "fbclid"] as const) {
    if (a[key]) fields[key] = a[key];
  }
  return fields;
}

/**
 * Campos del formulario "Get in touch with us PHP". Los que ya existían en
 * el sitio actual mantienen su nombre (name, last-name, email, phone,
 * country, state, message, phone-call, wing_shooting_interest,
 * i-agree-mails), así sigue funcionando lo que ya está asignado. Los nuevos
 * (experience, sms-consent*, utm_*, gclid, fbclid) los asigna Flyways en la
 * plataforma con el primer envío.
 */
export function buildContactFields(
  lead: Exclude<LeadInput, { variant: "newsletter" }>,
  submittedAt: Date,
): Record<string, string> {
  const fields: Record<string, string> = {
    ...nameFields(lead),
    email: lead.email,
    phone: lead.phone,
    wing_shooting_interest: "true",
  };

  if (lead.variant === "full") {
    fields.country = lead.country;
    fields.state = lead.state;
    if (lead.message) fields.message = lead.message;
    fields.experience = lead.experienceOfInterest;
    if (lead.agreeContact) fields["i-agree-mails"] = "true";
  }
  if (lead.preferPhoneCall) fields["phone-call"] = "I prefer a phone call";

  // Prueba del consentimiento de SMS (TCPA): sí/no y, si es sí, qué texto
  // aceptó, cuándo y en qué página.
  fields["sms-consent"] = lead.smsConsent ? "yes" : "no";
  if (lead.smsConsent) {
    fields["sms-consent-text"] = SMS_CONSENT_TEXT;
    fields["sms-consent-date"] = submittedAt.toISOString();
    if (lead.source) fields["sms-consent-page"] = lead.source;
  }

  return { ...fields, ...originFields(lead) };
}

/** Campos del formulario "Newsletter PHP" (name, last-name, email + origen). */
export function buildNewsletterFields(lead: LeadInput): Record<string, string> {
  return { ...nameFields(lead), email: lead.email, ...originFields(lead) };
}

async function postToForm(
  form: ConstantContactForm,
  fields: Record<string, string>,
  trackingId: string | undefined,
): Promise<void> {
  const { baseUri, endpoints } = getConfig();
  const endpoint = endpoints[form];
  if (!baseUri || !endpoint) throw new Error(`Constant Contact form "${form}" not configured`);

  const params = new URLSearchParams(fields);
  if (trackingId) params.set("trackingid__sb", trackingId);

  const url = `https://${SS_APP_HOST}/webforms/receivePostback/${encodeURIComponent(baseUri)}/${encodeURIComponent(endpoint)}/jsonp/?${params}`;
  const res = await fetch(url, {
    method: "GET",
    signal: AbortSignal.timeout(TIMEOUT_MS),
    cache: "no-store",
  });
  if (!res.ok) {
    throw new Error(`Constant Contact postback to "${form}" failed: ${res.status}`);
  }
}

/**
 * Manda la consulta a su formulario. Tira error si falla ese envío, para
 * que /api/lead caiga a Odoo directo. El alta extra al newsletter (casilla
 * del formulario de contacto) no hace fallar la consulta: solo se loguea.
 */
export async function sendToConstantContact(
  lead: LeadInput,
  trackingId: string | undefined,
): Promise<void> {
  if (lead.variant === "newsletter") {
    await postToForm("newsletter", buildNewsletterFields(lead), trackingId);
    return;
  }

  await postToForm("contact", buildContactFields(lead, new Date()), trackingId);

  if (lead.subscribeNewsletter && isConstantContactConfigured("newsletter")) {
    try {
      await postToForm("newsletter", buildNewsletterFields(lead), trackingId);
    } catch (err) {
      console.error("[lead] newsletter opt-in delivery to Constant Contact failed", err);
    }
  }
}

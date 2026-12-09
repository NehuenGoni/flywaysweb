import { z } from "zod";
import { ATTRIBUTION_KEYS, type Attribution } from "@/lib/attribution";

/**
 * Three lead form shapes, one pipeline. `variant` selects which one a
 * submission is:
 *  - "compact": name/email/phone, low friction, for tight placements.
 *  - "full": the CRM-style Schedule a Call form (contact details, trip
 *    context, consent) — used on /schedule-a-call, the header/hero CTAs
 *    and end-of-page CTAs.
 *  - "newsletter": the top-of-funnel pop-up (First/Last/Email only).
 *
 * All three share a honeypot (`company`) and `source` (the page path), and
 * all funnel into `normalizeLead` below so the API route and the Odoo
 * client don't need to know which variant they're handling.
 */

const shared = {
  email: z.string().email("Please enter a valid email"),
  // Honeypot — must stay empty. Bots fill it; humans don't see it.
  company: z.string().max(0).optional().or(z.literal("")),
  // Where the lead came from (page path), for routing/analytics.
  source: z.string().optional(),
  // reCAPTCHA v3 token — verified server-side when keys are configured;
  // absent/unverifiable tokens are logged but don't block submission while
  // NEXT_PUBLIC_RECAPTCHA_SITE_KEY is unset (see /api/lead).
  recaptchaToken: z.string().optional(),
  // Origen de la visita (UTM / gclid / fbclid) — ver src/lib/attribution.ts.
  attribution: z
    .object(
      Object.fromEntries(
        ATTRIBUTION_KEYS.map((key) => [key, z.string().max(200).optional()]),
      ) as Record<(typeof ATTRIBUTION_KEYS)[number], z.ZodOptional<z.ZodString>>,
    )
    .optional(),
};

/**
 * Label of the SMS opt-in checkbox. Kept in one place because the lead
 * records this exact text as proof of what the person agreed to: changing
 * it here changes both the form and that record.
 */
export const SMS_CONSENT_TEXT =
  "I agree to receive text messages from FlyWays. Consent is not a condition of purchase. Message frequency varies. Message and data rates may apply. You can unsubscribe at any time by replying STOP.";

/**
 * SMS opt-in: its own checkbox, unchecked by default and never required to
 * submit (consent to texts can't be bundled with sending the form).
 */
const smsConsent = z.boolean().optional();

export const leadCompactSchema = z.object({
  variant: z.literal("compact"),
  name: z.string().min(2, "Please enter your name"),
  phone: z.string().min(1, "Please enter a phone number"),
  preferPhoneCall: z.boolean().optional(),
  subscribeNewsletter: z.boolean().optional(),
  smsConsent,
  ...shared,
});

/** Experience of Interest — matches the client's document verbatim. */
export const experienceOfInterestOptions = [
  "Dove Hunting",
  "Mixed Bag",
  "Big Game",
  "Fly Fishing",
  "Beyond the Hunt",
  "Not sure yet",
] as const;

export const leadFullSchema = z.object({
  variant: z.literal("full"),
  firstName: z.string().min(1, "Please enter your first name"),
  lastName: z.string().min(1, "Please enter your last name"),
  phone: z.string().min(1, "Please enter a phone number"),
  // ISO 3166-1 alpha-2 code (or "OTHER") — see src/data/countries.ts.
  country: z.string().min(1, "Please select a country"),
  // Subdivision code when the country has one in src/data/subdivisions.ts,
  // otherwise free text (Country → State is a dependent dropdown in the UI).
  state: z.string().min(1, "Please select a state/province"),
  experienceOfInterest: z.enum(experienceOfInterestOptions, {
    error: "Please select an experience",
  }),
  message: z.string().max(2000).optional(),
  preferPhoneCall: z.boolean().optional(),
  subscribeNewsletter: z.boolean().optional(),
  // Opt-in, not a submit gate — the client's document lists this as an
  // optional checkbox that only controls whether we email the lead.
  agreeContact: z.boolean().optional(),
  smsConsent,
  ...shared,
});

export const leadNewsletterSchema = z.object({
  variant: z.literal("newsletter"),
  firstName: z.string().min(1, "Please enter your first name"),
  lastName: z.string().min(1, "Please enter your last name"),
  ...shared,
});

export const leadSchema = z.discriminatedUnion("variant", [
  leadCompactSchema,
  leadFullSchema,
  leadNewsletterSchema,
]);

export type LeadCompactInput = z.infer<typeof leadCompactSchema>;
export type LeadFullInput = z.infer<typeof leadFullSchema>;
export type LeadNewsletterInput = z.infer<typeof leadNewsletterSchema>;
export type LeadInput = z.infer<typeof leadSchema>;

/** A lead in the shape both the API route and the Odoo client want. */
export type NormalizedLead = {
  contactName: string;
  email: string;
  phone?: string;
  variant: LeadInput["variant"];
  source?: string;
  /** ISO country code, when the submission has one (full variant). */
  countryCode?: string;
  /** State/subdivision code or free text, when the submission has one. */
  stateCode?: string;
  experienceOfInterest?: string;
  /** True for the newsletter pop-up — tags the CRM lead accordingly. */
  isNewsletterSignup?: boolean;
  /** True only when the person checked the SMS opt-in box. */
  smsConsent?: boolean;
  /** UTM / click IDs de la visita, si los trajo. */
  attribution?: Attribution;
  /** Human-readable free text — trip context, consent, everything that
   *  doesn't map to a first-class CRM field. */
  description: string;
};

/**
 * Record of the SMS opt-in for the CRM: yes/no, and on yes, when, where and
 * the exact text agreed to (what a carrier or TCPA dispute asks for).
 */
function smsConsentLine(consent: boolean | undefined, source: string | undefined): string {
  if (!consent) return "SMS consent: No";
  const where = source ? ` on ${source}` : "";
  return `SMS consent: Yes — checked the opt-in box${where} at ${new Date().toISOString()}. Text agreed to: "${SMS_CONSENT_TEXT}"`;
}

/** Línea de origen para la descripción del lead, o null si no hay UTM. */
function attributionLine(attribution: Attribution | undefined): string | null {
  const parts = ATTRIBUTION_KEYS.filter((key) => attribution?.[key]).map(
    (key) => `${key}=${attribution![key]}`,
  );
  return parts.length ? `Visit origin: ${parts.join(", ")}` : null;
}

/** Collapse any variant into one shape for delivery (Odoo / logs). */
export function normalizeLead(lead: LeadInput): NormalizedLead {
  const normalized = normalizeVariant(lead);
  const origin = attributionLine(lead.attribution);
  return {
    ...normalized,
    attribution: lead.attribution,
    description: origin ? `${normalized.description}\n${origin}` : normalized.description,
  };
}

function normalizeVariant(lead: LeadInput): NormalizedLead {
  if (lead.variant === "compact") {
    const lines = [
      "Submitted via the short contact form.",
      lead.preferPhoneCall ? "Prefers a phone call." : null,
      `Newsletter: ${lead.subscribeNewsletter ? "Yes" : "No"}`,
      smsConsentLine(lead.smsConsent, lead.source),
    ].filter((line): line is string => Boolean(line));

    return {
      contactName: lead.name,
      email: lead.email,
      phone: lead.phone,
      variant: lead.variant,
      source: lead.source,
      smsConsent: lead.smsConsent === true,
      description: lines.join("\n"),
    };
  }

  if (lead.variant === "newsletter") {
    return {
      contactName: `${lead.firstName} ${lead.lastName}`.trim(),
      email: lead.email,
      variant: lead.variant,
      source: lead.source,
      isNewsletterSignup: true,
      description: "Subscribed via the \"Join the FlyWays Community\" pop-up.",
    };
  }

  const lines = [
    `Experience of interest: ${lead.experienceOfInterest}`,
    `Country: ${lead.country}`,
    `State/Province: ${lead.state}`,
    lead.message ? `Message: ${lead.message}` : null,
    lead.preferPhoneCall ? "Prefers a phone call." : null,
    `Newsletter: ${lead.subscribeNewsletter ? "Yes" : "No"}`,
    lead.agreeContact
      ? "Agreed to be contacted by FlyWays via email."
      : "Did NOT check the email-contact opt-in.",
    smsConsentLine(lead.smsConsent, lead.source),
  ].filter((line): line is string => Boolean(line));

  return {
    smsConsent: lead.smsConsent === true,
    contactName: `${lead.firstName} ${lead.lastName}`.trim(),
    email: lead.email,
    phone: lead.phone,
    variant: lead.variant,
    source: lead.source,
    countryCode: lead.country,
    stateCode: lead.state,
    experienceOfInterest: lead.experienceOfInterest,
    description: lines.join("\n"),
  };
}

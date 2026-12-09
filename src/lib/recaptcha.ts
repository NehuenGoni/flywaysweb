/**
 * reCAPTCHA v3 server-side verification. Degrades the same way Odoo does:
 * without RECAPTCHA_SECRET_KEY configured, verification is skipped (logged,
 * not blocked) so the form works end-to-end before the client hands over
 * keys. With it configured, a submission without a valid token is rejected.
 * The token comes from src/lib/recaptcha-client.ts (action "lead").
 * Always active alongside it: the honeypot (src/lib/lead.ts) and the per-IP
 * rate limit (src/lib/rate-limit.ts).
 */

export function isRecaptchaConfigured(): boolean {
  return Boolean(process.env.RECAPTCHA_SECRET_KEY);
}

/** Verifies a token against Google's siteverify endpoint. Never throws. */
export async function verifyRecaptcha(token: string | undefined): Promise<boolean> {
  const secret = process.env.RECAPTCHA_SECRET_KEY;
  if (!secret) return true; // not configured — degrade open, same as Odoo.
  if (!token) return false;

  try {
    const res = await fetch("https://www.google.com/recaptcha/api/siteverify", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({ secret, response: token }),
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) return false;
    const body = (await res.json()) as { success: boolean; score?: number; action?: string };
    // v3 returns a 0–1 score; 0.5 is Google's own suggested default threshold.
    // The action must match the one the form requested (no token reuse).
    return body.success && (body.score ?? 1) >= 0.5 && (!body.action || body.action === "lead");
  } catch {
    // Network/timeout failure shouldn't block a genuine lead.
    return true;
  }
}

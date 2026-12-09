/**
 * reCAPTCHA v3 del lado del navegador: carga el script de Google la primera
 * vez que se necesita (no en cada página) y devuelve un token para que
 * /api/lead lo verifique (src/lib/recaptcha.ts).
 *
 * Sin NEXT_PUBLIC_RECAPTCHA_SITE_KEY devuelve undefined y el servidor, sin
 * RECAPTCHA_SECRET_KEY, no lo exige.
 */

declare global {
  interface Window {
    grecaptcha?: {
      ready: (cb: () => void) => void;
      execute: (siteKey: string, options: { action: string }) => Promise<string>;
    };
  }
}

const SITE_KEY = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY;
const LOAD_TIMEOUT_MS = 8000;

let loading: Promise<void> | null = null;

function loadScript(siteKey: string): Promise<void> {
  if (window.grecaptcha) return Promise.resolve();
  if (loading) return loading;
  loading = new Promise<void>((resolve, reject) => {
    const script = document.createElement("script");
    script.src = `https://www.google.com/recaptcha/api.js?render=${encodeURIComponent(siteKey)}`;
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => {
      loading = null;
      reject(new Error("reCAPTCHA failed to load"));
    };
    document.head.appendChild(script);
  });
  return loading;
}

function withTimeout<T>(promise: Promise<T>): Promise<T> {
  return Promise.race([
    promise,
    new Promise<T>((_, reject) =>
      setTimeout(() => reject(new Error("reCAPTCHA timeout")), LOAD_TIMEOUT_MS),
    ),
  ]);
}

/** Precarga el script (por ejemplo, al enfocar el formulario). */
export function preloadRecaptcha(): void {
  if (SITE_KEY && typeof window !== "undefined") loadScript(SITE_KEY).catch(() => {});
}

/** Token para la acción dada, o undefined si no hay clave o no se pudo obtener. */
export async function getRecaptchaToken(action: string): Promise<string | undefined> {
  if (!SITE_KEY || typeof window === "undefined") return undefined;
  try {
    await withTimeout(loadScript(SITE_KEY));
    const grecaptcha = window.grecaptcha;
    if (!grecaptcha) return undefined;
    await withTimeout(new Promise<void>((resolve) => grecaptcha.ready(resolve)));
    return await withTimeout(grecaptcha.execute(SITE_KEY, { action }));
  } catch {
    // El servidor decide: con RECAPTCHA_SECRET_KEY configurada, sin token se rechaza.
    return undefined;
  }
}

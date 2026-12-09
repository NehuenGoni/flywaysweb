/**
 * Origen de la visita (UTM + click IDs de Google/Meta) para adjuntar a cada
 * consulta.
 *
 * Se lee de la URL en cada navegación y se guarda en localStorage; si una
 * visita posterior trae UTM nuevos, reemplazan a los anteriores ("último
 * origen con UTM"). Una visita sin UTM no borra lo guardado. Vence a los
 * 30 días.
 *
 * Las visitas que nunca traen UTM (directo, Google orgánico, ferias) no se
 * resuelven acá: las clasifica el tracker de Constant Contact Lead Gen & CRM
 * ("Direct Traffic", "Google Search") con su cookie — ver
 * src/components/analytics/SharpSpringTracker.tsx.
 */

export const ATTRIBUTION_KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
  "gclid",
  "fbclid",
] as const;

export type AttributionKey = (typeof ATTRIBUTION_KEYS)[number];
export type Attribution = Partial<Record<AttributionKey, string>>;

const STORAGE_KEY = "fw_attribution";
const MAX_AGE_MS = 30 * 24 * 60 * 60 * 1000;
const MAX_VALUE_LENGTH = 200;

type Stored = { capturedAt: number; values: Attribution };

function readStored(): Stored | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Stored;
    if (!parsed?.capturedAt || Date.now() - parsed.capturedAt > MAX_AGE_MS) {
      window.localStorage.removeItem(STORAGE_KEY);
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

/** Guarda los parámetros de origen de la URL actual, si trae alguno. */
export function captureAttribution(search: string): void {
  if (typeof window === "undefined") return;
  const params = new URLSearchParams(search);
  const values: Attribution = {};
  for (const key of ATTRIBUTION_KEYS) {
    const value = params.get(key)?.trim();
    if (value) values[key] = value.slice(0, MAX_VALUE_LENGTH);
  }
  if (Object.keys(values).length === 0) return;
  try {
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ capturedAt: Date.now(), values } satisfies Stored),
    );
  } catch {
    // localStorage bloqueado (modo privado estricto): la consulta sale sin UTM.
  }
}

/** Origen guardado para mandar con la consulta, o undefined si no hay. */
export function getAttribution(): Attribution | undefined {
  if (typeof window === "undefined") return undefined;
  return readStored()?.values;
}

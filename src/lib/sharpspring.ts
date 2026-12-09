/**
 * Constant Contact Lead Gen & CRM (ex SharpSpring): datos de la cuenta.
 *
 * Son públicos (el sitio actual los muestra en su HTML), por eso tienen
 * valores por defecto; las variables de entorno solo los pisan si algún día
 * cambia la cuenta.
 *
 * - ACCOUNT / TRACKER_HOST: el tracker que registra visitas y pone la cookie
 *   `__ss_tk` en el dominio del sitio.
 * - APP_HOST: donde se envían los formularios (mismo id de dominio que el
 *   tracker, prefijo "app-").
 */
const DOMAIN_ID = process.env.NEXT_PUBLIC_SS_DOMAIN_ID || "3S2TB8UZKK";

export const SS_ACCOUNT = process.env.NEXT_PUBLIC_SS_ACCOUNT || "KOI-1FZ71YN797LDIA";
export const SS_TRACKER_HOST = `koi-${DOMAIN_ID}.marketingautomation.services`;
export const SS_APP_HOST = `app-${DOMAIN_ID}.marketingautomation.services`;

/** Cookie del tracker que identifica al visitante (y su origen) en la plataforma. */
export const SS_TRACKING_COOKIE = "__ss_tk";

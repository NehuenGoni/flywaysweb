"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { SS_ACCOUNT, SS_TRACKER_HOST } from "@/lib/sharpspring";
import { captureAttribution } from "@/lib/attribution";

declare global {
  interface Window {
    _ss?: unknown[][];
  }
}

/**
 * Tracker de Constant Contact Lead Gen & CRM (el mismo snippet del sitio
 * actual) + captura de UTM.
 *
 * El tracker clasifica la visita ("Direct Traffic", "Google Search", UTM…)
 * y la guarda en la cookie `__ss_tk`. /api/lead manda esa cookie junto con
 * la consulta, y así el contacto entra a la plataforma (y de ahí a Odoo)
 * con su origen aunque no traiga UTM.
 *
 * El snippet original registra una sola visita por carga de página; como
 * acá las navegaciones son del lado del cliente, se registra una visita por
 * cada cambio de ruta.
 */
export function SharpSpringTracker() {
  const pathname = usePathname();
  const isFirst = useRef(true);

  useEffect(() => {
    captureAttribution(window.location.search);
    // La primera visita la registra el snippet al cargar.
    if (isFirst.current) {
      isFirst.current = false;
      return;
    }
    window._ss = window._ss || [];
    // ss.js toma la URL actual del documento al registrar la visita.
    window._ss.push(["_trackPageView"]);
  }, [pathname]);

  return (
    <Script id="sharpspring-tracker" strategy="afterInteractive">
      {`var _ss = window._ss = window._ss || [];
_ss.push(['_setDomain', 'https://${SS_TRACKER_HOST}/net']);
_ss.push(['_setAccount', '${SS_ACCOUNT}']);
_ss.push(['_trackPageView']);
window._pa = window._pa || {};
(function() {
  var ss = document.createElement('script');
  ss.type = 'text/javascript'; ss.async = true;
  ss.src = 'https://${SS_TRACKER_HOST}/client/ss.js?ver=2.4.0';
  var scr = document.getElementsByTagName('script')[0];
  scr.parentNode.insertBefore(ss, scr);
})();`}
    </Script>
  );
}

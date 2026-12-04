import type { NextConfig } from "next";
import type { Redirect } from "next/dist/lib/load-custom-routes";
import redirectsMap from "./docs/seo-migration/redirects-map.json";

/**
 * Migración WordPress + landings.flyways.com -> Next.js unificado.
 * Fuente única de verdad: docs/seo-migration/redirects-map.json (revisado
 * por el equipo de analytics antes del deploy). No dupliques reglas acá:
 * agregá/editá entradas en el JSON y esta función las traduce.
 *
 * `permanent: true` emite 308 (no un 301 literal: Next.js no soporta 301/302
 * clásicos vía redirects()). Google trata 308 como equivalente a un 301
 * permanente para efectos de indexación y transferencia de link equity.
 */
const CANONICAL_ORIGIN = "https://www.flyways.com";
const LANDINGS_HOST = "landings.flyways.com";

function generateRedirects(): Redirect[] {
  // El orden del array se preserva: las reglas exactas del JSON van antes
  // que los wildcards (`pattern: true`), así que un catch-all nunca gana
  // sobre una regla específica más arriba en la lista. El bloque de
  // landings va primero porque termina en su propio catch-all `/:path*`:
  // así ninguna regla de www dispara para un request del subdominio.
  const entries = [
    ...redirectsMap.redirects.filter((r) => r.domain === LANDINGS_HOST),
    ...redirectsMap.redirects.filter((r) => r.domain !== LANDINGS_HOST),
  ];

  return entries.map(({ old_url, new_url, domain }) => {
    if (old_url !== "/" && old_url.endsWith("/")) {
      // Next quita la barra final (308) antes de evaluar redirects(): un
      // source con "/" final nunca matchea y la URL termina en 404.
      throw new Error(`redirects-map.json: source con barra final: ${old_url}`);
    }

    const redirect: Redirect = {
      source: old_url,
      destination: new_url,
      permanent: true,
    };

    // Las entradas del subdominio viejo sólo deben aplicar cuando el request
    // llega con ese Host — requiere que landings.flyways.com esté agregado
    // como dominio en el hosting apuntando a este mismo deployment. El
    // destino tiene que ser absoluto: uno relativo deja al usuario en
    // landings.flyways.com sirviendo el sitio nuevo (contenido duplicado).
    if (domain === LANDINGS_HOST) {
      redirect.has = [{ type: "host", value: LANDINGS_HOST }];
      redirect.destination = `${CANONICAL_ORIGIN}${new_url}`;
    }

    return redirect;
  });
}

const nextConfig: NextConfig = {
  images: {
    // Fotos de experiencias/lodges y del equipo alojadas en Vercel Blob (store flyways-media).
    remotePatterns: [
      {
        protocol: "https",
        hostname: "pm7wtjb3rusbf6oi.public.blob.vercel-storage.com",
        pathname: "/experiences/**",
      },
      {
        protocol: "https",
        hostname: "pm7wtjb3rusbf6oi.public.blob.vercel-storage.com",
        pathname: "/team/**",
      },
      // Miniaturas de los videos de Vimeo (Video Gallery y experiencias).
      {
        protocol: "https",
        hostname: "i.vimeocdn.com",
        pathname: "/video/**",
      },
    ],
  },
  async redirects() {
    return generateRedirects();
  },
};

export default nextConfig;

"use client";

import Image from "next/image";
import { useState, useSyncExternalStore } from "react";
import type { MediaRef } from "@/content/types";
import { Eyebrow } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Lightbox } from "./Lightbox";

const FALLBACK_SIZE = [1600, 1067] as const;

/** Columnas según el ancho, igual que los breakpoints sm/lg de Tailwind. */
const columnQueries = ["(min-width: 1024px)", "(min-width: 640px)"] as const;

function currentColumns(): number {
  if (window.matchMedia(columnQueries[0]).matches) return 3;
  if (window.matchMedia(columnQueries[1]).matches) return 2;
  return 1;
}

function subscribeColumns(onChange: () => void) {
  const lists = columnQueries.map((q) => window.matchMedia(q));
  lists.forEach((l) => l.addEventListener("change", onChange));
  return () => lists.forEach((l) => l.removeEventListener("change", onChange));
}

/**
 * Reparte las fotos en columnas: cada una va a la columna más corta, según su
 * proporción. A diferencia de `columns-*` de CSS (que llena de arriba abajo y
 * redistribuye todo), el resultado para las primeras N fotos no depende de las
 * que vienen después: "Show all" solo agrega abajo, nada de lo visible se
 * mueve, y el orden se lee de izquierda a derecha.
 */
function toColumns(photos: MediaRef[], count: number): number[][] {
  const cols: number[][] = Array.from({ length: count }, () => []);
  const heights = new Array<number>(count).fill(0);
  photos.forEach((photo, i) => {
    const [w, h] = [photo.width ?? FALLBACK_SIZE[0], photo.height ?? FALLBACK_SIZE[1]];
    const target = heights.indexOf(Math.min(...heights));
    cols[target].push(i);
    heights[target] += h / w;
  });
  return cols;
}

/**
 * Galería tipo masonry. Arranca mostrando solo las primeras `initial` fotos
 * (el resto ni se monta, así no se descargan) y se expande con "Show all".
 * Cada foto se abre en el visor ampliado.
 */
export function Gallery({
  photos,
  eyebrow = "Gallery",
  heading,
  initial = 6,
}: {
  photos: MediaRef[];
  eyebrow?: string;
  heading: string;
  initial?: number;
}) {
  const [expanded, setExpanded] = useState(false);
  const [active, setActive] = useState<number | null>(null);
  // En el server se asume escritorio (3); el cliente corrige al hidratar.
  const columnCount = useSyncExternalStore(subscribeColumns, currentColumns, () => 3);

  if (photos.length === 0) return null;

  const visible = expanded ? photos : photos.slice(0, initial);
  const hidden = photos.length - visible.length;
  const columns = toColumns(visible, columnCount);

  return (
    <div>
      <Reveal>
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2 className="font-display mt-3 text-3xl sm:text-4xl">{heading}</h2>
      </Reveal>

      <div className="mt-10 flex items-start gap-4">
        {columns.map((indexes, c) => (
          <div key={c} className="flex min-w-0 flex-1 flex-col gap-4">
            {indexes.map((i) => {
              const photo = visible[i];
              return (
                <button
                  key={photo.src}
                  type="button"
                  aria-label={`Enlarge photo ${i + 1} of ${photos.length}`}
                  onClick={() => setActive(i)}
                  className="block w-full cursor-zoom-in overflow-hidden rounded-xl"
                >
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    width={photo.width ?? FALLBACK_SIZE[0]}
                    height={photo.height ?? FALLBACK_SIZE[1]}
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="h-auto w-full transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.03]"
                  />
                </button>
              );
            })}
          </div>
        ))}
      </div>

      {photos.length > initial && (
        <div className="mt-6 flex justify-center">
          <button
            type="button"
            aria-expanded={expanded}
            onClick={() => setExpanded((value) => !value)}
            className="rounded-full border border-ink/20 px-6 py-3 text-sm font-medium transition hover:border-ink/40 hover:bg-ink/5"
          >
            {expanded ? "Show fewer photos" : `Show all ${photos.length} photos (+${hidden})`}
          </button>
        </div>
      )}

      {active !== null && (
        <Lightbox photos={visible} index={active} onClose={() => setActive(null)} onChange={setActive} />
      )}
    </div>
  );
}

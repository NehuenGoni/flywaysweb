/**
 * Videos de FlyWays alojados en Vimeo. El sitio solo guarda el ID: la
 * miniatura y la duración se leen del oEmbed público de Vimeo en build
 * (ver src/lib/vimeo.ts), así que agregar un video es sumar una línea acá.
 *
 * Los videos tienen que ser públicos (o permitir embeber en el dominio del
 * sitio) en Vimeo; si no, el reproductor no carga.
 */
export interface Video {
  vimeoId: string;
  /** Título prolijo para el sitio (el de Vimeo a veces viene sin tildes). */
  title: string;
  /** Experiencia a la que pertenece (slug de experiences.ts). */
  experienceSlug?: string;
  /** Video destacado de su experiencia: se muestra en /experiences/[slug]. */
  featured?: boolean;
  /** Si muestra un lodge puntual, también se ve en /lodges/[slug]. */
  lodgeSlug?: string;
}

/** El video principal de FlyWays: va primero y en grande en /gallery/video. */
export const mainVideo: Video = {
  vimeoId: "1236278144",
  title: "FlyWays Argentina, The Experience",
};

// TODO(client): sumar el "video de Nico" cuando lo suban a Vimeo.
export const videos: Video[] = [
  {
    vimeoId: "820855590",
    title: "Estancia Los Chañares & Posta del Norte",
    experienceSlug: "dove-hunting-cordoba",
    featured: true,
  },
  {
    vimeoId: "1236570632",
    title: "Birds Everywhere",
    experienceSlug: "dove-hunting-cordoba",
  },
  {
    vimeoId: "1239607192",
    title: "Estancia del Monte — Mixed Bag in Buenos Aires",
    experienceSlug: "mixed-bag",
    featured: true,
    lodgeSlug: "estancia-del-monte",
  },
  {
    vimeoId: "1088144006",
    title: "Estancia La Pampa — Big Game",
    experienceSlug: "big-game",
    featured: true,
  },
  {
    vimeoId: "1121257392",
    title: "Fly Fishing Through the Heart of Patagonia",
    experienceSlug: "fly-fishing-patagonia",
    featured: true,
  },
  {
    vimeoId: "1117986042",
    title: "The Best Fly Fishing in Argentina — Nomad Program",
    experienceSlug: "fly-fishing-patagonia",
  },
  {
    vimeoId: "1121257226",
    title: "A Nomad Fly Fishing Expedition",
    experienceSlug: "fly-fishing-patagonia",
  },
  {
    vimeoId: "1121270253",
    title: "Tulip Experience in Patagonia",
    experienceSlug: "beyond-the-hunt",
  },
];

export function featuredVideoFor(experienceSlug: string): Video | undefined {
  return videos.find((v) => v.featured && v.experienceSlug === experienceSlug);
}

export function videoForLodge(lodgeSlug: string): Video | undefined {
  return videos.find((v) => v.lodgeSlug === lodgeSlug);
}

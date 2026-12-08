import type { Experience, Lodge, MediaRef, Program } from "./types";
import { mediaIndex } from "./media-index";

/**
 * Fotos de experiencias, lodges y programas. Viven en Vercel Blob (no en el
 * repo) bajo `experiences/<experiencia>/<lodge>/<sección>/<archivo>.webp`,
 * reflejando las carpetas que entregó el cliente (HERO / THE LODGING /
 * THE SHOOTING|HUNTING / THE SERVICE). Acá se elige cuál foto va en cada
 * lugar; el resto de la carpeta del lodge/programa pasa a su galería.
 */
export const MEDIA_BASE = "https://pm7wtjb3rusbf6oi.public.blob.vercel-storage.com/experiences";

function ref(path: string, alt: string): MediaRef {
  const size = mediaIndex[path];
  if (!size) throw new Error(`[media] foto inexistente en media-index: ${path}`);
  return { src: `${MEDIA_BASE}/${path}`, alt, width: size[0], height: size[1] };
}

/** Rutas de todas las fotos de una carpeta, sin las excluidas. */
function photosIn(folder: string, exclude: string[] = []): string[] {
  return Object.keys(mediaIndex).filter((p) => p.startsWith(`${folder}/`) && !exclude.includes(p));
}

function galleryOf(folder: string, label: string, exclude: string[] = []): MediaRef[] {
  return photosIn(folder, exclude).map((p, i) => ref(p, `${label} — photo ${i + 1}`));
}

/* ── Experiencias (HERO a nivel experiencia) ─────────────────────────────── */

const experienceHeroes: Record<string, string> = {
  "dove-hunting-cordoba": "dove-hunting-cordoba/hero/impact-1-1.webp",
  "big-game": "big-game/hero/5.webp",
  // Mixed Bag y Fly Fishing no traen carpeta HERO propia: se usó la mejor foto real.
  "mixed-bag": "mixed-bag/estancia-del-monte/the-shooting/buenos-aires-mixed-bag-1-38.webp",
  "fly-fishing-patagonia": "patagonia-fly-fishing/echoes-of-patagonia/dji-0057.webp",
};

export function withExperienceMedia(experience: Experience): Experience {
  const path = experienceHeroes[experience.slug];
  if (!path) return experience;
  return { ...experience, hero: ref(path, experience.title) };
}

/* ── Lodges ──────────────────────────────────────────────────────────────── */

interface LodgePhotos {
  folder: string;
  hero: string;
  /**
   * La foto principal de cada sección, en el orden de lodge.sections
   * (normalmente Lodging / Shooting|Hunting / Service, más Access si el lodge
   * la tiene). Va primera en el carrusel; el resto de la carpeta de la sección
   * la sigue.
   */
  sections: string[];
}

const lodgePhotos: Record<string, LodgePhotos> = {
  "los-chanares": {
    folder: "dove-hunting-cordoba/estancia-los-chanares",
    hero: "hero/golden-hour-mediterranean-estate.webp",
    sections: [
      "the-lodging/gn1-4014-1.webp",
      "the-shooting/fly-ways-institucional-647.webp",
      "the-service/fly-ways-institucional-953.webp",
    ],
  },
  "posta-del-norte": {
    folder: "dove-hunting-cordoba/posta-del-norte",
    hero: "hero/golden-mediterranean-courtyard-retreat.webp",
    sections: [
      "the-lodging/copia-de-copy-of-greennation-65.webp",
      "the-shooting/a7303782.webp",
      "the-service/copia-de-copy-of-greennation-64.webp",
    ],
  },
  "estancia-del-monte": {
    folder: "mixed-bag/estancia-del-monte",
    hero: "the-lodging/sunlit-ivy-covered-mediterranean-villa.webp",
    sections: [
      "the-lodging/mediterranean-villa-pool-paradise.webp",
      "the-shooting/golden-marsh-at-dawn.webp",
      "the-service/buenos-aires-mixed-bag-1-79.webp",
    ],
  },
  "estancia-santa-rita": {
    folder: "mixed-bag/santa-rita",
    hero: "hero/golden-hour-countryside-estate.webp",
    sections: [
      "the-lodging/cozy-rustic-manor-living-room.webp",
      "the-shooting/21.webp",
      "the-service/4.webp",
    ],
  },
  "mountain-lodge": {
    folder: "big-game/mountain-lodge",
    // Sin carpeta HERO: la fachada con los trofeos es la mejor toma del lodge.
    hero: "the-hunting/ecb5b55c-42b2-4954-a937-ca8b9abf1234.webp",
    sections: [
      "the-lodging/rustic-lodge-gathering-by-the-fire.webp",
      "the-hunting/img-4904.webp",
      "the-service/ech7550.webp",
    ],
  },
  "estancia-la-pampa": {
    folder: "big-game/estancia-la-pampa",
    hero: "hero/golden-hour-horned-companions.webp",
    sections: [
      "the-lodging/89b3c171-d0f2-4e1a-8c33-d99c2355518f.webp",
      "the-hunting/1783e904-1f1c-4f8c-8796-4541ecf1fd31.webp",
      "the-service/65ddf395-426a-4e24-959e-f39db91eda12-1-105-c.webp",
      "access/9e888498-32a4-44e2-b1b3-88396205b9c3-1-105-c.webp",
    ],
  },
  "river-bend-patagonia": {
    folder: "big-game/river-bend-patagonia",
    hero: "hero/dji-0427-2-1.webp",
    // Solo tiene The Hunting y Access.
    sections: ["the-hunting/img-7567.webp", "the-access/img-3346.webp"],
  },
};

export function withLodgeMedia(lodge: Lodge): Lodge {
  const photos = lodgePhotos[lodge.slug];
  if (!photos) return lodge;

  const at = (rel: string) => `${photos.folder}/${rel}`;
  const heroPath = at(photos.hero);
  const sections = lodge.sections.map((section, i) => {
    const rel = photos.sections[i];
    if (!rel) return section;
    const lead = at(rel);
    const folder = lead.slice(0, lead.lastIndexOf("/"));
    const paths = [lead, ...photosIn(folder, [lead, heroPath])];
    const images = paths.map((p, n) => ref(p, `${lodge.name} — ${section.heading} ${n + 1}`));
    return { ...section, image: images[0], images };
  });

  return {
    ...lodge,
    hero: ref(heroPath, lodge.name),
    sections,
    // El hero va primero: arriba es solo un fondo y acá se puede ampliar.
    gallery: [heroPath, ...photosIn(photos.folder, [heroPath])].map((p, i) =>
      ref(p, `${lodge.name} — photo ${i + 1}`),
    ),
  };
}

/* ── Photo Gallery (/gallery/photo) ──────────────────────────────────────── */

/**
 * Fotos propias de la galería general, entregadas por el cliente aparte de
 * las de cada lodge (Blob: experiences/gallery/). Se excluyeron las que ya se
 * usan en páginas de lodge o programa, para no repetirlas. Una sola galería,
 * sin secciones: la carpeta no venía separada por experiencia. El orden está
 * curado para alternar experiencias; la primera también es el fondo del hero.
 */
const galleryPhotoList: [path: string, alt: string][] = [
  ["gallery/mf-2009-122-320.webp", "Flock of eared doves in flight"],
  ["gallery/dsc-0027.webp", "Shooting doves over a sunflower field"],
  ["gallery/9.webp", "Hunter with his red stag trophy in the grass"],
  ["gallery/hooke-tecka-90.webp", "Angler holding a trout"],
  ["gallery/buenos-aires-mixed-bag-1-5.webp", "Two hunters with their ducks at sunset by the marsh"],
  ["gallery/8c9a1761-hdr.webp", "Lodge living room with leather sofas"],
  ["gallery/dsc-0058.webp", "Hunter shooting from the edge of the field"],
  ["gallery/05-im-2009-067-2739.webp", "Blackbuck antelope running"],
  ["gallery/hooke-tecka-50.webp", "Anglers on a mountain lake below snowy peaks"],
  ["gallery/es-067.webp", "Dessert served at dinner"],
  ["gallery/img-1128.webp", "Young hunter with her red stag"],
  ["gallery/dji-0420.webp", "Fishing lodge on a Patagonian lake"],
  ["gallery/buenos-aires-mixed-bag-1-51.webp", "Pointer dog with its handler"],
  ["gallery/mf-035-2018-55.webp", "Hunter shooting with his loader at his side"],
  ["gallery/7.webp", "Two hunters carrying a red stag's antlers across a field"],
  ["gallery/dsc-0294.webp", "Fly fisherman wading a fast river"],
  ["gallery/a7303709.webp", "Dinner around the lodge's dining table"],
  ["gallery/mf-2008-129-0017.webp", "Cattle and doves over a Córdoba field"],
  ["gallery/07-im-2009-067-3204.webp", "Hunters walking out with their rifles"],
  ["gallery/img-7192.webp", "Riverside lunch on a float trip"],
  ["gallery/pmg08470.webp", "Two hunters shooting in a green field"],
  ["gallery/img-6989.webp", "Hunter with a red stag trophy"],
  ["gallery/sp17535.webp", "Lodge exterior seen from the garden"],
  ["gallery/img-2810.webp", "Hunter shooting over sunflowers"],
  ["gallery/03-im-2009-050-0660.webp", "Blackbuck herd on the plains at dusk"],
  ["gallery/buenos-aires-mixed-bag-1-29.webp", "Three hunters with the day's duck bag by the lagoon"],
  ["gallery/edward-balsavage-2.webp", "Guests arriving at the lodge"],
  ["gallery/edward-balsavage-23.webp", "Hunter firing a shotgun"],
  ["gallery/04-im-2009-067-1901.webp", "Hunter kneeling with his big game trophy"],
  ["gallery/8c9a9383.webp", "Lodge exterior and gardens"],
  ["gallery/dsc-6683.webp", "Hunters shooting doves at the edge of the brush"],
  ["gallery/08-im-2009-050-0072.webp", "Hunter glassing the plains with binoculars"],
  ["gallery/dsc-0014.webp", "Field lunch in the shade of the trees"],
  ["gallery/dji-20260329125805-0013-d.webp", "Aerial view of a riverside camp"],
  ["gallery/dsc-6748.webp", "Two young hunters at lunch"],
  ["gallery/img-7105.webp", "Hunter with a water buffalo trophy"],
  ["gallery/es-070.webp", "Lodge pool and gardens"],
  ["gallery/chanares-32.webp", "Hunter shooting from the reeds next to his guide"],
  ["gallery/pmg09523.webp", "Guest horseback riding"],
  ["gallery/a7303751.webp", "Hunter and guide sharing a laugh in the field"],
  ["gallery/09-im-2009-050-0407.webp", "Hunters with their big game trophy on the plains"],
  ["gallery/dsc05478.webp", "Field lunch tent set up in the brush"],
  ["gallery/mf-2009-113-63.webp", "Thousands of doves rising from the field"],
  ["gallery/02-im-2009-050-0274.webp", "Two hunters walking the grassland hills"],
  ["gallery/8c9a1836-hdr.webp", "Lodge bar and dining room"],
  ["gallery/img-8582.webp", "Upland hunter in the grasslands"],
  ["gallery/dsc-5909.webp", "Group photo of hunters and guides"],
  ["gallery/sp17769.webp", "Lunch on the lodge's covered terrace"],
  ["gallery/pmg00333.webp", "Detail of an engraved over-and-under shotgun"],
  ["gallery/01-im-2009-050-0154.webp", "Hunters in the field at sunset"],
  ["gallery/dsc09612.webp", "Van on a dirt road through the hills"],
  ["gallery/es-012.webp", "Guests relaxing on the lodge lawn"],
  ["gallery/sierra-brava-2014-64.webp", "Doves over the hills of Córdoba"],
  ["gallery/sp17680.webp", "Guest bedroom with twin beds"],
  ["gallery/8c9a1333.webp", "Dove counter in a hunter's hand"],
  ["gallery/lch02102019drone-30.webp", "Aerial view of an estancia in the hills"],
  ["gallery/mf-005-2024-10-2-hdr.webp", "Lodge pool and quincho"],
  ["gallery/dsc-0227.webp", "Hammocks in the shade for an afternoon siesta"],
  ["gallery/group-cronin-237.webp", "Hunting group in front of the lodge"],
  ["gallery/mf-038-2022-582-hdr.webp", "Lodge study and dining room"],
  ["gallery/mf-2011-069-1180-2.webp", "Clouds of doves over the fields"],
  ["gallery/lch02232019-834.webp", "Guests relaxing on the lodge patio"],
  ["gallery/mf-038-2022-570-hdr.webp", "Lodge bedroom with twin beds"],
  ["gallery/mf-005-2024-252-hdr.webp", "Lodge bar and wine cellar"],
  ["gallery/0020.webp", "Dove hunter in a sunflower field"],
];

export function galleryPhotos(): MediaRef[] {
  return galleryPhotoList.map(([path, alt]) => ref(path, alt));
}

/**
 * Fondo del hero de la galería: una panorámica (palomas sobre las sierras),
 * porque el hero es una franja ancha y una foto cerrada se ve ampliada y
 * desenfocada. No es la primera de la grilla, para no abrir con la misma foto.
 */
export function galleryHero(): MediaRef {
  return ref("gallery/sierra-brava-2014-64.webp", "Doves over the hills of Córdoba");
}

/* ── Programas de pesca ──────────────────────────────────────────────────── */

export interface ProgramMedia {
  hero: MediaRef;
  gallery: MediaRef[];
}

const programPhotos: Record<string, { folder: string; hero: string }> = {
  "echoes-of-patagonia": {
    folder: "patagonia-fly-fishing/echoes-of-patagonia",
    hero: "dji-0103.webp",
  },
  "nomad-fishing-experience": {
    folder: "patagonia-fly-fishing/nomad-fishing-experience",
    hero: "dji-0524.webp",
  },
};

export function withProgramMedia(program: Program): Program {
  const photos = programPhotos[program.slug];
  if (!photos) return program;
  const heroPath = `${photos.folder}/${photos.hero}`;
  // La toma del hero de la experiencia ya se ve arriba de todo: no se repite.
  const exclude = [heroPath, ...Object.values(experienceHeroes)];
  return { ...program, hero: ref(heroPath, program.name), gallery: galleryOf(photos.folder, program.name, exclude) };
}

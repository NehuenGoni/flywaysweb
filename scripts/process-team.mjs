/**
 * Procesa las fotos del equipo para subirlas a Vercel Blob (store flyways-media).
 *
 *   node scripts/process-team.mjs "<carpeta con las fotos originales>"
 *
 * Los originales se nombran "<orden>- <Nombre> - <Cargo>.<ext>". Para una foto
 * sin nombre (se muestra sin texto), el nombre es "_": "33- _ - Field Team.jpg";
 * el cargo igual se usa para ubicarla en un grupo. Genera:
 *   - .team-out/color/<slug>.webp    → fotos a color: subir a Blob bajo `team/color/`
 *   - .team-out/<slug>.webp          → fotos en blanco y negro: ya están en Blob bajo `team/`
 *   - src/content/team-data.generated.ts → datos + blurDataURL para el sitio
 *
 * Color o blanco y negro se detecta solo, mirando la saturación de la foto.
 * Las de color van a otra carpeta de Blob para que la URL cambie y el CDN no
 * siga sirviendo la versión vieja en blanco y negro.
 */
import { mkdir, readdir, rm, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outDir = path.join(root, ".team-out");
const dataFile = path.join(root, "src/content/team-data.generated.ts");

const input = process.argv[2];
if (!input) {
  console.error('Uso: node scripts/process-team.mjs "<carpeta de fotos>"');
  process.exit(1);
}

/** Owners y founder se muestran más grandes, así que llevan más resolución (ver owners en team.ts). */
const OWNER_ROLE = /\b(owner|founder)\b/i;

/**
 * Personas cuya foto ya subida a Blob se reemplazó por otra: el archivo lleva
 * un sufijo de versión para que la URL cambie y el CDN no siga sirviendo la
 * anterior. Subir la versión nueva, no pisar la vieja.
 * (juan-mansilla: la foto vieja era en realidad la de Tomas Ciprian.
 *  alex-mitri: foto nueva de la tanda final del cliente.)
 */
const PHOTO_VERSION = { "juan-mansilla": 2, "alex-mitri": 2 };
const SIZE = { owner: [1280, 1600], team: [960, 1200] };
const RATIO = 4 / 5;

/**
 * Foco del recorte [x, y] como fracción del original (0–1). Casi todos los
 * retratos horizontales tienen a la persona cerca del centro; acá solo los
 * que se corren. En verticales y= .4 deja aire arriba de la cabeza.
 */
const DEFAULT_FOCUS = [0.5, 0.4];
const FOCUS = {
  "alex-mitri": [0.45, 0.4],
  "jessica-ciappa": [0.4, 0.4],
  "daniel-lujan": [0.45, 0.4],
  "natalia-cejas": [0.57, 0.4],
  "ruben-rivarola": [0.46, 0.4],
  "mariana-ferreyra": [0.47, 0.4],
  "raul-grigolato": [0.46, 0.4],
};

const clamp = (n, min, max) => Math.min(Math.max(n, min), max);

const FILE_RE = /^(\d+)-\s*(.+?)\s+-\s+(.+?)\.(?:jpe?g|png|webp)$/i;

const slugify = (s) =>
  s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const kb = (n) => `${(n / 1024).toFixed(0)} KB`;

const files = (await readdir(input)).filter((f) => FILE_RE.test(f));
if (files.length === 0) {
  console.error(`No encontré fotos con el formato "N- Nombre - Cargo.ext" en ${input}`);
  process.exit(1);
}

/** True si la foto tiene color: compara los canales R, G y B en una miniatura. */
async function hasColor(buf) {
  const { data } = await sharp(buf).resize(48, 48, { fit: "inside" }).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  let diff = 0;
  for (let i = 0; i < data.length; i += 3) {
    diff += Math.abs(data[i] - data[i + 1]) + Math.abs(data[i + 1] - data[i + 2]);
  }
  // B&N con viraje leve (JPEG/webp de celular) da < 8; una foto a color real, > 20.
  return diff / (data.length / 3) > 15;
}

await rm(outDir, { recursive: true, force: true });
await mkdir(path.join(outDir, "color"), { recursive: true });

const people = [];
const slugs = new Set();
let before = 0;
let after = 0;

for (const file of files) {
  const [, order, rawName, rawRole] = file.match(FILE_RE);
  // Algunos nombres de archivo traen un "_" sobrante al final del cargo.
  const role = rawRole.replace(/_+$/, "").trim();
  // "_" = foto sin nombre: no muestra texto y su slug sale del orden.
  const name = rawName.trim() === "_" ? "" : rawName;
  const baseSlug = name ? slugify(name) : `team-${order}`;
  const slug = PHOTO_VERSION[baseSlug] ? `${baseSlug}-v${PHOTO_VERSION[baseSlug]}` : baseSlug;
  if (slugs.has(slug)) throw new Error(`Slug repetido: ${slug} (${file})`);
  slugs.add(slug);

  const src = path.join(input, file);
  const [targetW] = OWNER_ROLE.test(role) ? SIZE.owner : SIZE.team;

  // Se aplica la orientación EXIF antes de medir y recortar.
  const { data: upright, info: meta } = await sharp(src).rotate().toBuffer({ resolveWithObject: true });

  // Mayor recorte 4:5 que entra en el original, centrado en el foco de la persona.
  const [fx, fy] = FOCUS[baseSlug] ?? DEFAULT_FOCUS;
  const wide = meta.width / meta.height > RATIO;
  const cropW = wide ? Math.round(meta.height * RATIO) : meta.width;
  const cropH = wide ? meta.height : Math.round(meta.width / RATIO);
  const left = clamp(Math.round(fx * meta.width - cropW / 2), 0, meta.width - cropW);
  const top = clamp(Math.round(fy * meta.height - cropH / 2), 0, meta.height - cropH);

  // Sin agrandar: el ancho es el objetivo, o el del recorte si el original es más chico.
  const w = Math.min(targetW, cropW);
  const h = Math.round(w / RATIO);

  const buf = await sharp(upright)
    .extract({ left, top, width: cropW, height: cropH })
    .resize(w, h)
    .webp({ quality: 78, effort: 5 })
    .toBuffer({ resolveWithObject: true });

  const blur = await sharp(buf.data).resize(16).webp({ quality: 40 }).toBuffer();

  const color = await hasColor(buf.data);
  await writeFile(path.join(outDir, color ? "color" : "", `${slug}.webp`), buf.data);

  const srcSize = (await stat(src)).size;
  before += srcSize;
  after += buf.data.length;

  // Debajo de ~700px de ancho el recorte ya no llena la card en pantallas 2x.
  const small = w < 700;
  console.log(
    `${order.padStart(2)} ${(name || `(sin nombre) ${slug}`).padEnd(26)} ${color ? "color" : "b&n  "} ${`${meta.width}x${meta.height}`.padEnd(10)} → ` +
      `${`${buf.info.width}x${buf.info.height}`.padEnd(10)} ${kb(srcSize).padStart(8)} → ${kb(buf.data.length).padStart(7)}` +
      (small ? "   ⚠ origen chico, se verá blando" : ""),
  );

  people.push({
    order: Number(order),
    slug,
    name,
    role,
    color,
    width: buf.info.width,
    height: buf.info.height,
    blurDataURL: `data:image/webp;base64,${blur.toString("base64")}`,
  });
}

people.sort((a, b) => a.order - b.order);

const ts = `// Generado por scripts/process-team.mjs — no editar a mano.
export interface TeamPhoto {
  order: number;
  slug: string;
  /** Vacío = foto sin nombre (no muestra texto). */
  name: string;
  role: string;
  /** true → vive en Blob bajo team/color/; false → bajo team/ (blanco y negro). */
  color: boolean;
  width: number;
  height: number;
  blurDataURL: string;
}

export const teamPhotos: TeamPhoto[] = ${JSON.stringify(people, null, 2)};
`;
await writeFile(dataFile, ts);

console.log(`\n${people.length} fotos · ${kb(before)} → ${kb(after)}`);
const colorCount = people.filter((p) => p.color).length;
console.log(`${colorCount} a color → subí ${path.join(outDir, "color")} a Blob bajo "team/color/".`);
console.log(`${people.length - colorCount} en blanco y negro → ${outDir} (bajo "team/"; solo hace falta subir las nuevas).`);

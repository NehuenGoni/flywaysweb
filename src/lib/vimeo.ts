import type { Video } from "@/content/videos";

/** Un video listo para renderizar: datos propios + lo que devuelve Vimeo. */
export interface VideoWithMeta extends Video {
  /** Miniatura en 1280px desde i.vimeocdn.com; undefined si Vimeo no respondió. */
  thumbnail?: string;
  /** "2:22" */
  duration?: string;
}

function formatDuration(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = Math.round(seconds % 60);
  return `${m}:${String(s).padStart(2, "0")}`;
}

/**
 * Lee miniatura y duración del oEmbed público de Vimeo. Se cachea sin
 * vencimiento (las páginas siguen siendo estáticas) y, si Vimeo falla, la
 * tarjeta se muestra igual con un fondo liso en vez de romper el build.
 */
export async function withVimeoMeta(video: Video): Promise<VideoWithMeta> {
  try {
    const url = `https://vimeo.com/api/oembed.json?url=${encodeURIComponent(
      `https://vimeo.com/${video.vimeoId}`,
    )}&width=1280`;
    const res = await fetch(url, { cache: "force-cache" });
    if (!res.ok) return video;
    const data = (await res.json()) as { thumbnail_url?: string; duration?: number };
    return {
      ...video,
      thumbnail: data.thumbnail_url,
      duration: typeof data.duration === "number" ? formatDuration(data.duration) : undefined,
    };
  } catch {
    return video;
  }
}

export function vimeoEmbedUrl(vimeoId: string, autoplay = true): string {
  const params = new URLSearchParams({
    dnt: "1",
    title: "0",
    byline: "0",
    portrait: "0",
    ...(autoplay && { autoplay: "1" }),
  });
  return `https://player.vimeo.com/video/${vimeoId}?${params}`;
}

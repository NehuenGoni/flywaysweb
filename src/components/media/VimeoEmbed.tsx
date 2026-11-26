"use client";

import Image from "next/image";
import { useState } from "react";
import { vimeoEmbedUrl, type VideoWithMeta } from "@/lib/vimeo";
import { cn } from "@/lib/utils";

/**
 * Miniatura con botón de play. El iframe de Vimeo recién se monta al hacer
 * clic, así la página no carga el reproductor (pesado) de entrada.
 */
export function VimeoEmbed({
  video,
  className,
  sizes = "(min-width: 1024px) 66vw, 100vw",
}: {
  video: VideoWithMeta;
  className?: string;
  sizes?: string;
}) {
  const [playing, setPlaying] = useState(false);

  return (
    <div className={cn("relative aspect-video overflow-hidden rounded-2xl bg-ink", className)}>
      {playing ? (
        <iframe
          src={vimeoEmbedUrl(video.vimeoId)}
          title={video.title}
          allow="autoplay; fullscreen; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 h-full w-full"
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          aria-label={`Play video: ${video.title}`}
          className="group absolute inset-0 h-full w-full"
        >
          <VideoThumb video={video} sizes={sizes} large />
        </button>
      )}
    </div>
  );
}

/** Miniatura + play + duración. La usan VimeoEmbed y las tarjetas de VideoGrid. */
export function VideoThumb({
  video,
  sizes,
  large = false,
}: {
  video: VideoWithMeta;
  sizes: string;
  large?: boolean;
}) {
  return (
    <>
      {video.thumbnail && (
        <Image
          src={video.thumbnail}
          alt=""
          fill
          sizes={sizes}
          className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
        />
      )}
      <span aria-hidden className="absolute inset-0 bg-ink/25 transition-colors group-hover:bg-ink/10" />
      <span
        aria-hidden
        className={cn(
          "absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-paper/90 text-ink shadow-lg transition-transform group-hover:scale-110",
          large ? "h-20 w-20 text-2xl" : "h-14 w-14 text-lg",
        )}
      >
        <span className="translate-x-0.5">▶</span>
      </span>
      {video.duration && (
        <span className="absolute bottom-3 right-3 rounded-md bg-ink/80 px-2 py-0.5 text-xs font-medium text-paper">
          {video.duration}
        </span>
      )}
    </>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import { vimeoEmbedUrl, type VideoWithMeta } from "@/lib/vimeo";
import { Reveal } from "@/components/ui/Reveal";
import { VideoThumb } from "./VimeoEmbed";

/**
 * Grilla de tarjetas de video (miniatura, play, título). Al tocar una se
 * abre un visor a pantalla completa con el reproductor de Vimeo.
 */
export function VideoGrid({
  videos,
  labels,
}: {
  videos: VideoWithMeta[];
  /** Etiqueta chica arriba del título (ej. el navLabel de la experiencia), por vimeoId. */
  labels?: Record<string, string>;
}) {
  const [active, setActive] = useState<VideoWithMeta | null>(null);

  return (
    <>
      <div className="grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {videos.map((video, i) => (
          <Reveal key={video.vimeoId} delay={(i % 3) * 0.06}>
            <button
              type="button"
              onClick={() => setActive(video)}
              className="group block w-full text-left"
            >
              <span className="relative block aspect-video overflow-hidden rounded-xl bg-ink">
                <VideoThumb
                  video={video}
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                />
              </span>
              {labels?.[video.vimeoId] && (
                <span className="mt-3 block font-display text-xs uppercase tracking-[0.2em] text-olive">
                  {labels[video.vimeoId]}
                </span>
              )}
              <span className="mt-1 block font-display text-lg leading-snug">{video.title}</span>
            </button>
          </Reveal>
        ))}
      </div>

      {active && <VideoModal video={active} onClose={() => setActive(null)} />}
    </>
  );
}

function VideoModal({ video, onClose }: { video: VideoWithMeta; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={video.title}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 sm:p-10"
      onClick={onClose}
    >
      <button
        ref={closeRef}
        type="button"
        aria-label="Close"
        onClick={onClose}
        className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-paper/10 text-paper backdrop-blur transition hover:bg-paper/25"
      >
        <span aria-hidden className="text-2xl leading-none">
          ×
        </span>
      </button>
      <div
        className="w-full max-w-5xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-black">
          <iframe
            src={vimeoEmbedUrl(video.vimeoId)}
            title={video.title}
            allow="autoplay; fullscreen; picture-in-picture"
            allowFullScreen
            className="absolute inset-0 h-full w-full"
          />
        </div>
        <p className="mt-4 text-center font-display text-lg text-paper/85">{video.title}</p>
      </div>
    </div>
  );
}

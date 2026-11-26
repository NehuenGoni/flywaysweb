import { Eyebrow } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import type { VideoWithMeta } from "@/lib/vimeo";
import { VimeoEmbed } from "./VimeoEmbed";

/**
 * Bloque "On video": título + texto a la izquierda, reproductor de Vimeo
 * (click-to-load) a la derecha. Lo usan las páginas de experiencia y de lodge.
 */
export function FeaturedVideo({ video, blurb }: { video: VideoWithMeta; blurb: string }) {
  return (
    <div className="grid items-center gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
      <Reveal>
        <Eyebrow>On video</Eyebrow>
        <h2 className="font-display mt-3 text-3xl sm:text-4xl">{video.title}</h2>
        <p className="mt-4 text-ink/70">{blurb}</p>
        <ButtonLink href="/gallery/video" variant="outline" className="mt-6">
          More videos
        </ButtonLink>
      </Reveal>
      <Reveal delay={0.1}>
        <VimeoEmbed video={video} sizes="(min-width: 1024px) 60vw, 100vw" />
      </Reveal>
    </div>
  );
}

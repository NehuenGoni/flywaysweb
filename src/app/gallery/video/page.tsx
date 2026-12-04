import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { PageHero } from "@/components/ui/PageHero";
import { Section, Eyebrow } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { VimeoEmbed } from "@/components/media/VimeoEmbed";
import { VideoGrid } from "@/components/media/VideoGrid";
import { CtaBand } from "@/components/sections/CtaBand";
import { mainVideo, videos } from "@/content/videos";
import { getExperience } from "@/content/index";
import { withVimeoMeta } from "@/lib/vimeo";

export const metadata: Metadata = pageMetadata({
  title: "Video Gallery",
  description:
    "Watch FlyWays Argentina in the field: our lodges in Córdoba, mixed bag in Buenos Aires, big game in La Pampa and fly fishing in Patagonia.",
  path: "/gallery/video",
});

export default async function GalleryVideoPage() {
  const [main, ...rest] = await Promise.all([mainVideo, ...videos].map(withVimeoMeta));

  // Etiqueta de cada tarjeta: el navLabel de su experiencia (ej. "Dove Hunting").
  const labels = Object.fromEntries(
    rest.flatMap((v) => {
      const label = v.experienceSlug && getExperience(v.experienceSlug)?.navLabel;
      return label ? [[v.vimeoId, label]] : [];
    }),
  );

  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title="Video Gallery"
        subhead="FlyWays in the field — press play and come along."
      />

      <Section tone="paper">
        <Reveal>
          <Eyebrow>Featured</Eyebrow>
          <h2 className="font-display mt-3 text-3xl sm:text-4xl">{main.title}</h2>
        </Reveal>
        <Reveal delay={0.1}>
          <VimeoEmbed video={main} className="mt-8" sizes="(min-width: 1280px) 1200px, 100vw" />
        </Reveal>
      </Section>

      <Section tone="paperDim">
        <Reveal>
          <Eyebrow>More from the field</Eyebrow>
          <h2 className="font-display mt-3 mb-10 text-3xl sm:text-4xl">Our experiences on video</h2>
        </Reveal>
        <VideoGrid videos={rest} labels={labels} />
      </Section>

      <CtaBand heading="Ready to see it in person?" />
    </>
  );
}

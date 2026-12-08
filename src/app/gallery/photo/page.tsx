import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { Gallery } from "@/components/media/Gallery";
import { CtaBand } from "@/components/sections/CtaBand";
import { galleryHero, galleryPhotos } from "@/content/media";

export const metadata: Metadata = pageMetadata({
  title: "Photo Gallery",
  description:
    "Photos from the field with FlyWays Argentina: dove hunting in Córdoba, mixed bag, big game and Patagonia fly fishing — the hunt, the people and the food.",
  path: "/gallery/photo",
});

export default function GalleryPhotoPage() {
  const photos = galleryPhotos();

  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title="Photo Gallery"
        subhead="The field, the hunt and the table — a look at a FlyWays trip."
        image={galleryHero()}
      />

      <Section tone="paper">
        <Gallery
          photos={photos}
          eyebrow="Gallery"
          heading="Dove, mixed bag, big game and fly fishing"
          initial={12}
        />
      </Section>

      <CtaBand heading="Ready to see it in person?" />
    </>
  );
}

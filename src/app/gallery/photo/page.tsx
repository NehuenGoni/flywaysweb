import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { Gallery } from "@/components/media/Gallery";
import { CtaBand } from "@/components/sections/CtaBand";
import { galleryPhotoGroups } from "@/content/media";

export const metadata: Metadata = pageMetadata({
  title: "Photo Gallery",
  description:
    "Photos from the field with FlyWays Argentina: dove hunting in Córdoba, mixed bag, big game and Patagonia fly fishing — the hunt, the people and the food.",
  path: "/gallery/photo",
});

export default function GalleryPhotoPage() {
  const groups = galleryPhotoGroups();

  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title="Photo Gallery"
        subhead="The field, the hunt and the table — a look at a FlyWays trip."
        image={groups[0]?.photos[0]}
      />

      {groups.map((group, i) => (
        <Section
          key={group.experienceSlug}
          id={group.experienceSlug}
          tone={i % 2 === 0 ? "paper" : "paperDim"}
        >
          <Gallery photos={group.photos} eyebrow="Gallery" heading={group.label} />
        </Section>
      ))}

      <CtaBand heading="Ready to see it in person?" />
    </>
  );
}

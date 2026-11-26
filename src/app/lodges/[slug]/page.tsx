import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/ui/PageHero";
import { Section, Eyebrow } from "@/components/ui/Section";
import { Prose } from "@/components/ui/Prose";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { ScheduleCallButton } from "@/components/ui/ScheduleCallButton";
import { ProseFeature } from "@/components/sections/ProseFeature";
import { Gallery } from "@/components/media/Gallery";
import { ActivityGrid } from "@/components/experience/ActivityGrid";
import { FeaturedVideo } from "@/components/media/FeaturedVideo";
import { videoForLodge } from "@/content/videos";
import { withVimeoMeta } from "@/lib/vimeo";
import { RatesTable } from "@/components/lodge/RatesTable";
import { WhenToComeTable } from "@/components/experience/WhenToComeTable";
import { Recognition } from "@/components/lodge/Recognition";
import { Endorsements } from "@/components/home/Endorsements";
import { CtaBand } from "@/components/sections/CtaBand";
import { lodgeSlugs, getLodge, experienceForLodge } from "@/content/index";
import { businessUnitForExperienceIcon } from "@/lib/analytics";
import { pageHeroTone, toneByIcon } from "@/lib/tone";

export function generateStaticParams() {
  return lodgeSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const lodge = getLodge(slug);
  if (!lodge) return {};
  const experience = experienceForLodge(slug);
  const title = experience ? `${lodge.name} — ${experience.navLabel}` : lodge.name;
  const description = `${lodge.name}: ${lodge.heroSubhead}`;
  return {
    title,
    description,
    alternates: { canonical: `/lodges/${lodge.slug}` },
    openGraph: { title, description, url: `/lodges/${lodge.slug}` },
    ...(lodge.status === "placeholder" && { robots: { index: false, follow: true } }),
  };
}

export default async function LodgePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const lodge = getLodge(slug);
  if (!lodge) notFound();

  const experience = experienceForLodge(slug);
  const icon = experience?.icon ?? "dove";
  const mediaTone = toneByIcon[icon];
  const businessUnit = businessUnitForExperienceIcon(icon);
  const video = videoForLodge(lodge.slug);
  const lodgeVideo = video ? await withVimeoMeta(video) : undefined;

  return (
    <>
      <PageHero
        eyebrow={experience?.navLabel ?? "Lodge"}
        title={lodge.name}
        subhead={lodge.heroSubhead}
        tone={pageHeroTone(icon)}
        icon={icon}
        image={lodge.hero}
        video={lodge.heroVideo}
      >
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-paper/80">
          <span>{lodge.location}</span>
          {lodge.capacity && (
            <>
              <span aria-hidden className="text-paper/30">·</span>
              <span>{lodge.capacity}</span>
            </>
          )}
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          <ScheduleCallButton
            placement="page"
            variant="onDark"
            size="lg"
            businessUnit={businessUnit}
            experience={experience?.navLabel}
          />
          {experience && (
            <ButtonLink
              href={`/experiences/${experience.slug}`}
              variant="ghost"
              size="lg"
              className="text-paper/80 hover:text-paper"
            >
              ← Back to {experience.navLabel}
            </ButtonLink>
          )}
        </div>
      </PageHero>

      {(lodge.slug === "los-chanares" || lodge.slug === "posta-del-norte") && (
        <Endorsements
          marks={[
            { name: "Orvis Endorsed", src: "/logos/orvis.png" },
            { name: "Beretta Trident", src: "/logos/beretta.png" },
            { name: "Trip Advisor", src: "/logos/tripadvisor.png" },
          ]}
        />
      )}

      {/* Intro */}
      <Section tone="paper">
        <Reveal>
          <Prose paragraphs={lodge.intro} size="lg" className="max-w-3xl" />
        </Reveal>
      </Section>

      {/* Activities (e.g. "A True Patagonian Experience") */}
      {lodge.activities && (
        <Section tone="paperDim">
          <ActivityGrid group={lodge.activities} />
        </Section>
      )}

      {/* The Lodging / The Shooting|Hunting / The Service, in order, zig-zagging */}
      {lodge.sections.map((section, i) => (
        <Section key={section.heading} tone={i % 2 === 0 ? "paperDim" : "paper"}>
          <ProseFeature
            section={section}
            mediaTone={mediaTone}
            mediaIcon={icon}
            mediaLabel={lodge.name}
            reverse={i % 2 === 1}
          />
        </Section>
      ))}

      {/* Lodge video (Vimeo) */}
      {lodgeVideo && (
        <Section tone={lodge.sections.length % 2 === 0 ? "paperDim" : "paper"}>
          <FeaturedVideo
            video={lodgeVideo}
            blurb={`The lodge, the fields and the hunt at ${lodge.name}.`}
          />
        </Section>
      )}

      {/* Gallery */}
      {lodge.gallery && lodge.gallery.length > 0 && (
        <Section tone="paper">
          <Gallery photos={lodge.gallery} heading={"Inside " + lodge.name} />
        </Section>
      )}

      {/* Amenities */}
      {lodge.amenities && lodge.amenities.length > 0 && (
        <Section tone="paper">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <Reveal>
              <Eyebrow>The lodge</Eyebrow>
              <h2 className="font-display mt-3 text-3xl sm:text-4xl">What to expect</h2>
            </Reveal>
            <Reveal delay={0.1}>
              <ul className="flex flex-wrap gap-2.5">
                {lodge.amenities.map((a) => (
                  <li
                    key={a}
                    className="rounded-full border border-ink/12 bg-paper-dim px-4 py-2 text-sm text-ink/80"
                  >
                    {a}
                  </li>
                ))}
              </ul>
              {lodge.amenitiesNote && (
                <Prose paragraphs={lodge.amenitiesNote} className="mt-6" />
              )}
            </Reveal>
          </div>
        </Section>
      )}

      {/* When to come */}
      {lodge.whenToCome && (
        <Section tone="paperDim">
          <WhenToComeTable table={lodge.whenToCome} />
        </Section>
      )}

      {/* Recognition */}
      {lodge.recognition && (lodge.recognition.orvis || lodge.recognition.beretta) && (
        <Section tone="paper">
          <Reveal>
            <Eyebrow>Recognition</Eyebrow>
            <h2 className="font-display mt-3 mb-8 text-3xl sm:text-4xl">
              Earned, not given
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <Recognition orvis={lodge.recognition.orvis} beretta={lodge.recognition.beretta} />
          </Reveal>
        </Section>
      )}

      {/* Rates */}
      {lodge.rates ? (
        <Section tone="teal">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <Reveal>
              <Eyebrow className="text-sky">Pricing</Eyebrow>
              <h2 className="font-display mt-3 text-3xl sm:text-4xl">
                {lodge.rates.kind === "published"
                  ? "Clear rates, published up front"
                  : "Rates built around your trip"}
              </h2>
              <p className="mt-5 max-w-sm text-paper/75">
                {lodge.rates.kind === "published"
                  ? `No hidden numbers, no surprises. Here is exactly what a stay at ${lodge.name} costs.`
                  : `Group size, dates and program shape the rate at ${lodge.name}. Schedule a call for a personalized quote.`}
              </p>
              {lodge.rates.dailyIncludes && lodge.rates.dailyIncludes.length > 0 && (
                <div className="mt-8">
                  <p className="font-display text-xs uppercase tracking-[0.22em] text-sky">
                    All of our nightly rates include
                  </p>
                  <ul className="mt-4 grid gap-x-6 gap-y-2 text-sm text-paper/80 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                    {lodge.rates.dailyIncludes.map((item) => (
                      <li key={item} className="flex gap-2">
                        <span aria-hidden className="text-sky">
                          ✓
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </Reveal>
            <Reveal delay={0.1}>
              <RatesTable
                rates={lodge.rates}
                lodgeName={lodge.name}
                businessUnit={businessUnit}
                experience={experience?.navLabel}
              />
            </Reveal>
          </div>
        </Section>
      ) : (
        <Section tone="teal" className="text-center">
          <Reveal>
            <Eyebrow className="text-sky">Pricing</Eyebrow>
            <h2 className="font-display mx-auto mt-3 max-w-xl text-3xl sm:text-4xl">
              Rates and full details coming soon
            </h2>
            <p className="mx-auto mt-4 max-w-md text-paper/75">
              We&apos;re finalizing this lodge. Schedule a call and we&apos;ll walk
              you through everything for your dates.
            </p>
            <div className="mt-8">
              <ScheduleCallButton
                placement="page"
                variant="onDark"
                size="lg"
                businessUnit={businessUnit}
                experience={experience?.navLabel}
              />
            </div>
          </Reveal>
        </Section>
      )}

      <CtaBand
        heading={`Ready to plan your stay at ${lodge.name}?`}
        businessUnit={businessUnit}
        experience={experience?.navLabel}
      />
    </>
  );
}

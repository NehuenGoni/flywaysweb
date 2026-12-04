import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { PageHero } from "@/components/ui/PageHero";
import { Section, Eyebrow } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { LodgeCard } from "@/components/lodge/LodgeCard";
import { PlanRoute } from "@/components/plan/PlanRoute";
import { LeadSection } from "@/components/sections/LeadSection";
import { getExperience, lodgesForExperience } from "@/content/index";
import type { SeasonColumn } from "@/content/types";

/**
 * The two dove-hunting rate seasons. The lodge's When to Come table now
 * splits the year into four quarters (for the weather); this page keeps the
 * simpler two-season view that matches the rates.
 */
const seasonColumns: SeasonColumn[] = [
  { id: "summer", name: "Summer Season", window: "Jan 1 – Mar 31", summary: "Sunflower Season" },
  { id: "regular", name: "Regular Season", window: "Apr 1 – Dec 31", summary: "Corn and soy bean harvesting season" },
];

export const metadata: Metadata = pageMetadata({
  title: "Plan your trip",
  description:
    "When to come, which lodge fits you, and how to get to Córdoba. Everything you need to plan a FlyWays dove hunting trip.",
  path: "/plan-your-trip",
});

export default function PlanYourTripPage() {
  const doveExperience = getExperience("dove-hunting-cordoba");
  const doveLodges = doveExperience ? lodgesForExperience(doveExperience) : [];

  return (
    <>
      <PageHero
        eyebrow="Plan your trip"
        title="THREE QUESTIONS AND YOU’LL BE ON YOUR WAY"
        subhead="When should you come, which lodge fits you, and how do you get here? Work through these — then schedule a call and we'll handle the rest."
      />

      {/* 1 — When should I come */}
      <Section tone="paper" id="when">
        <Reveal>
          <Eyebrow size="lg">01 — When should I come?</Eyebrow>
          <h2 className="font-display mt-3 max-w-2xl text-3xl sm:text-4xl">
            Our season runs all year round
          </h2>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ink/75">
            In Córdoba the doves fly all year — there&apos;s no off-season to
            plan around. Two seasons, both exceptional; come whenever suits you.
          </p>
        </Reveal>
        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {seasonColumns.map((col, i) => (
            <Reveal key={col.id} delay={i * 0.08}>
              <div className="h-full rounded-2xl border border-ink/10 bg-paper p-7">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-display text-xl">{col.name}</h3>
                  <span className="text-xs uppercase tracking-[0.14em] text-olive">
                    {col.window}
                  </span>
                </div>
                {col.summary && (
                  <p className="mt-3 text-sm leading-relaxed text-ink/70">{col.summary}</p>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* 2 — Which lodge fits me */}
      <Section tone="paperDim" id="lodge">
        <Reveal>
          <Eyebrow size="lg">02 — Which lodge fits me?</Eyebrow>
          <h2 className="font-display mt-3 max-w-2xl text-3xl sm:text-4xl">
            Same standard, different setting
          </h2>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ink/75">
            Both dove lodges hold the same level of service, food and field
            quality. The choice comes down to group size and the kind of stay you
            want.
          </p>
        </Reveal>
        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {doveLodges.map((lodge, i) => (
            <Reveal key={lodge.slug} delay={i * 0.08}>
              <LodgeCard lodge={lodge} />
            </Reveal>
          ))}
        </div>
      </Section>

      {/* 3 — How do I get there */}
      <Section tone="teal" id="getting-here">
        <Reveal>
          <Eyebrow size="lg" className="text-sky">03 — How do I get there?</Eyebrow>
          <h2 className="font-display mt-3 max-w-2xl text-3xl sm:text-4xl">
            Easier than you&apos;d think
          </h2>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-paper/75">
            Córdoba is a city of over 3 million people, so there are plenty of
            flight options. It has direct service from Buenos Aires, Lima,
            Santiago, Panama, São Paulo and Rio — pick your departure city for
            the most common routing.
          </p>
        </Reveal>
        <div className="mt-10">
          <PlanRoute />
        </div>
      </Section>

      <LeadSection
        heading="Ready when you are"
        body="Tell us your dates, group size, and we'll put together a plan — or schedule a call to talk it through."
      />
    </>
  );
}

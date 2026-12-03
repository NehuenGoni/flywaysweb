import Image from "next/image";
import Link from "next/link";
import { getExperience } from "@/content/experiences";
import type { ExperienceIconName } from "@/components/brand/icons";
import { Placeholder } from "@/components/media/Placeholder";
import type { MediaRef } from "@/content/types";
import { toneByIcon } from "@/lib/tone";

// Home "Choose your experience": one card per experience, each linking to that
// experience's page. Copy is the client's home-specific text (it deliberately
// doesn't name a specific estancia), so it lives here rather than reusing
// experience.cardSummary.
const PICKS: { slug: string; summary: string }[] = [
  {
    slug: "dove-hunting-cordoba",
    summary:
      "World-class dove hunting year-round in the legendary fields of northern Córdoba, complemented by exceptional accommodations and the authentic Argentine hospitality that has defined Flyways for over two decades.",
  },
  {
    slug: "mixed-bag",
    summary:
      "Discover the remarkable diversity of Argentine wingshooting, from ducks and perdiz to pigeons and doves, in the fertile Pampas of Buenos Aires, with stays at elegant country estates.",
  },
  {
    slug: "big-game",
    summary:
      "Pursue red stag, water buffalo, wild boar and other prized species across Argentina’s breathtaking landscapes, accompanied by expert guides and welcomed into exceptional hunting lodges.",
  },
  {
    slug: "fly-fishing-patagonia",
    summary:
      "Discover Patagonia’s pristine rivers, lakes and remote waters through expertly guided fly fishing adventures, combining the comfort of exceptional lodges with the thrill of glamping-style wilderness expeditions.",
  },
];

type Pick = {
  key: string;
  title: string;
  summary: string;
  href: string;
  icon: ExperienceIconName;
  image?: MediaRef;
};

function buildPicks(): Pick[] {
  return PICKS.map(({ slug, summary }): Pick | null => {
    const experience = getExperience(slug);
    if (!experience) return null;
    return {
      key: experience.slug,
      title: experience.navLabel,
      summary,
      href: `/experiences/${experience.slug}`,
      icon: experience.icon,
      image: experience.hero,
    };
  }).filter((p): p is Pick => Boolean(p));
}

export function FeaturedPicks() {
  const picks = buildPicks();

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {picks.map((pick) => (
        <Link
          key={pick.key}
          href={pick.href}
          className="group flex flex-col overflow-hidden rounded-2xl border border-ink/10 bg-paper transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:shadow-xl"
        >
          {pick.image ? (
            <div className="aspect-[4/3] overflow-hidden">
              <Image
                src={pick.image.src}
                alt={pick.image.alt}
                width={pick.image.width ?? 1600}
                height={pick.image.height ?? 1200}
                sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
              />
            </div>
          ) : (
            <Placeholder
              tone={toneByIcon[pick.icon]}
              icon={pick.icon}
              rounded={false}
              className="aspect-[4/3] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
            />
          )}
          <div className="flex flex-1 flex-col p-6">
            <h3 className="font-display text-2xl">{pick.title}</h3>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-ink/70">{pick.summary}</p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-teal">
              Explore
              <span className="transition-transform duration-200 group-hover:translate-x-1">→</span>
            </span>
          </div>
        </Link>
      ))}
    </div>
  );
}

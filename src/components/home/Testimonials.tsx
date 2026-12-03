import { Section, Eyebrow } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { testimonials } from "@/data/testimonials";
import { getGoogleReviews } from "@/lib/google-reviews";

/** Most Google reviews to show; Google returns at most 5. */
const MAX_GOOGLE_REVIEWS = 3;
const MIN_GOOGLE_RATING = 4;

function Stars({ rating = 5 }: { rating?: number }) {
  const full = Math.round(rating);
  return (
    <div className="text-sky" role="img" aria-label={`${rating} out of 5 stars`}>
      {"★".repeat(full)}
      <span className="text-ink/20">{"★".repeat(5 - full)}</span>
    </div>
  );
}

const card = "flex h-full flex-col rounded-2xl border border-ink/10 bg-paper-dim p-7";

/**
 * Client-supplied guest testimonials, plus live Google reviews once the
 * Places API is configured (see src/lib/google-reviews.ts). Without it, only
 * the testimonials show and the Google rating badge is hidden.
 */
export async function Testimonials() {
  const google = await getGoogleReviews();
  const googleReviews = (google?.reviews ?? [])
    .filter((r) => r.rating >= MIN_GOOGLE_RATING)
    .slice(0, MAX_GOOGLE_REVIEWS);

  return (
    <Section tone="paper">
      <Reveal>
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <Eyebrow>Reviews</Eyebrow>
            <h2 className="font-display mt-3 max-w-xl text-3xl sm:text-5xl">
              The kind of trip people book again before they leave.
            </h2>
          </div>
          {google && (
            <a
              href={google.mapsUri}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 transition-opacity hover:opacity-75"
            >
              <div className="flex items-center gap-2">
                <span className="font-display text-2xl text-ink">{google.rating.toFixed(1)}</span>
                <Stars rating={google.rating} />
              </div>
              <p className="mt-1 text-xs uppercase tracking-[0.14em] text-ink/55">
                {google.count} reviews on Google →
              </p>
            </a>
          )}
        </div>
      </Reveal>

      <div className="mt-12 grid gap-6 lg:grid-cols-3">
        {testimonials.map((t, i) => (
          <Reveal key={t.author} delay={i * 0.08}>
            <figure className={card}>
              <Stars rating={t.rating} />
              <blockquote className="mt-4 flex-1 text-[0.98rem] leading-relaxed text-ink/85">
                “{t.quote}”
              </blockquote>
              <figcaption className="mt-6 border-t border-ink/10 pt-4">
                <div className="font-medium text-ink">{t.author}</div>
                <div className="text-xs uppercase tracking-[0.12em] text-ink/50">{t.detail}</div>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>

      {googleReviews.length > 0 && (
        <div className="mt-6 grid gap-6 lg:grid-cols-3">
          {googleReviews.map((r, i) => (
            <Reveal key={`${r.author}-${i}`} delay={i * 0.08}>
              <figure className={card}>
                <Stars rating={r.rating} />
                <blockquote className="mt-4 flex-1 text-[0.98rem] leading-relaxed text-ink/85">
                  “{r.text}”
                </blockquote>
                <figcaption className="mt-6 border-t border-ink/10 pt-4">
                  <div className="font-medium text-ink">
                    {r.authorUri ? (
                      <a href={r.authorUri} target="_blank" rel="noopener noreferrer" className="hover:underline">
                        {r.author}
                      </a>
                    ) : (
                      r.author
                    )}
                  </div>
                  <div className="text-xs uppercase tracking-[0.12em] text-ink/50">
                    Google review{r.relativeTime && ` · ${r.relativeTime}`}
                  </div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      )}
    </Section>
  );
}

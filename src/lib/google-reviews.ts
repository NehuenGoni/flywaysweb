/**
 * Google reviews for the FlyWays Business Profile, via the Places API (New)
 * Place Details endpoint. Server-only: the API key must never reach the
 * browser.
 *
 * Inactive until both env vars are set (see .env.example). While either is
 * missing — or if Google errors — getGoogleReviews() returns null and the
 * site shows only the client-supplied testimonials.
 *
 * Google returns at most 5 reviews (its "most relevant"), plus the overall
 * rating and review count. The response is cached for a day, so the page
 * costs about one API call per day, not one per visit.
 *
 * Docs: https://developers.google.com/maps/documentation/places/web-service/place-details
 */

const REVALIDATE_SECONDS = 60 * 60 * 24;
const TIMEOUT_MS = 8_000;
const FIELD_MASK = "rating,userRatingCount,googleMapsUri,reviews";

export type GoogleReview = {
  author: string;
  /** Link to the reviewer's Google profile (required attribution). */
  authorUri?: string;
  rating: number;
  text: string;
  /** e.g. "2 months ago", as Google phrases it. */
  relativeTime: string;
};

export type GoogleReviews = {
  rating: number;
  count: number;
  /** The place on Google Maps, for a "read all reviews" link. */
  mapsUri?: string;
  reviews: GoogleReview[];
};

type PlaceDetails = {
  rating?: number;
  userRatingCount?: number;
  googleMapsUri?: string;
  reviews?: {
    rating?: number;
    relativePublishTimeDescription?: string;
    text?: { text?: string };
    originalText?: { text?: string };
    authorAttribution?: { displayName?: string; uri?: string };
  }[];
};

export async function getGoogleReviews(): Promise<GoogleReviews | null> {
  const apiKey = process.env.GOOGLE_PLACES_API_KEY;
  const placeId = process.env.GOOGLE_PLACE_ID;
  if (!apiKey || !placeId) return null;

  try {
    const res = await fetch(
      `https://places.googleapis.com/v1/places/${encodeURIComponent(placeId)}?languageCode=en`,
      {
        headers: { "X-Goog-Api-Key": apiKey, "X-Goog-FieldMask": FIELD_MASK },
        next: { revalidate: REVALIDATE_SECONDS },
        signal: AbortSignal.timeout(TIMEOUT_MS),
      },
    );
    if (!res.ok) {
      console.error(`[google-reviews] Places API ${res.status}: ${await res.text()}`);
      return null;
    }
    const place = (await res.json()) as PlaceDetails;
    if (!place.rating || !place.userRatingCount) return null;

    const reviews: GoogleReview[] = (place.reviews ?? [])
      .map((r) => ({
        author: r.authorAttribution?.displayName ?? "Google user",
        authorUri: r.authorAttribution?.uri,
        rating: r.rating ?? 0,
        text: (r.originalText?.text ?? r.text?.text ?? "").trim(),
        relativeTime: r.relativePublishTimeDescription ?? "",
      }))
      .filter((r) => r.text.length > 0);

    return {
      rating: place.rating,
      count: place.userRatingCount,
      mapsUri: place.googleMapsUri,
      reviews,
    };
  } catch (error) {
    console.error("[google-reviews] request failed", error);
    return null;
  }
}

import type { Metadata } from "next";
import { siteConfig } from "@/data/site";

/**
 * Next merges metadata shallowly: a page that sets `openGraph` or `twitter`
 * replaces the layout's whole object, and a page that doesn't inherits the
 * layout's — so every page used to share the home's og:title, og:description
 * and og:url. Build all of a page's SEO fields here, from one title,
 * description and path, so the canonical and the social preview can't drift.
 */
export const sharedOpenGraph = {
  type: "website",
  siteName: siteConfig.name,
  locale: "en_US",
} as const;

export function pageMetadata({
  title,
  description,
  path,
  titleIncludesBrand = false,
}: {
  /** Page title. The layout template appends " | FlyWays" unless
   *  `titleIncludesBrand` is set. */
  title: string;
  description: string;
  /** Path from the site root, e.g. "/rates". Used for canonical and og:url. */
  path: string;
  /** The title already ends in the brand (e.g. the client's SEO titles for
   *  experiences): use it verbatim instead of appending the suffix again. */
  titleIncludesBrand?: boolean;
}): Metadata {
  const socialTitle = titleIncludesBrand ? title : `${title} | ${siteConfig.shortName}`;
  return {
    title: titleIncludesBrand ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: { ...sharedOpenGraph, title: socialTitle, description, url: path },
    twitter: { card: "summary_large_image", title: socialTitle, description },
  };
}

import type { Metadata } from "next";

export const SITE_URL = "https://www.zack-adams.com";
export const SITE_NAME = "Zack Adams";
export const DEFAULT_TITLE = "Zack Adams — Product-minded engineer";
export const DEFAULT_DESCRIPTION =
  "Product lead and senior engineer, 9+ years building data and AI tools for people making fast, high-stakes decisions — dispatchers, field offices, ops teams.";

export const GITHUB_URL = "https://github.com/drzackyll";
export const LINKEDIN_URL = "https://www.linkedin.com/in/zacharydadams/";

/** Every indexable route; drives sitemap.xml. */
export const ROUTES = ["/", "/work", "/work/ai-dispatching", "/work/rescue-analytics", "/zyne", "/about"] as const;
export type Route = (typeof ROUTES)[number];

const OG_IMAGE = {
  url: "/images/og-default.png",
  width: 1200,
  height: 630,
  alt: "Zack Adams, product-minded engineer: I work where product, design and code meet.",
};

/** Open Graph + Twitter defaults, also used by the root layout for routes without their own metadata. */
export function socialMetadata(title: string, description: string, path?: Route): Pick<Metadata, "openGraph" | "twitter"> {
  return {
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      locale: "en_US",
      title,
      description,
      ...(path && { url: path }),
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [{ url: OG_IMAGE.url, alt: OG_IMAGE.alt }],
    },
  };
}

/**
 * Full metadata for one route. Next.js merges metadata shallowly, so a page that set only
 * openGraph.title would lose the layout's openGraph images; this always returns the complete set.
 * Pass no title for the home page, which uses DEFAULT_TITLE as-is.
 */
export function pageMetadata({ title, description, path }: { title?: string; description: string; path: Route }): Metadata {
  const fullTitle = title ? `${title} — ${SITE_NAME}` : DEFAULT_TITLE;
  return {
    // The layout's "%s — Zack Adams" template fills in sub-page titles; the home page opts out.
    title: title ?? { absolute: DEFAULT_TITLE },
    description,
    alternates: { canonical: path },
    ...socialMetadata(fullTitle, description, path),
  };
}

export function absoluteUrl(path: Route): string {
  return path === "/" ? SITE_URL : `${SITE_URL}${path}`;
}

export function breadcrumbJsonLd(items: { name: string; path: Route }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

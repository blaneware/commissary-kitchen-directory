import type { Metadata } from "next";

export const PUBLIC_SITE_URL = "https://commissary-directory.apps.grok.bot";
export const OG_IMAGE_URL = `${PUBLIC_SITE_URL}/og-image.png`;
export const OG_IMAGE_ALT = "Commissary Directory preview: US shared and commissary kitchens, published rates, and local rulebooks.";

export function siteUrl(): string {
  return PUBLIC_SITE_URL;
}

export function canonical(path: string): { alternates: { canonical: string } } {
  return { alternates: { canonical: path } };
}

export function pageUrl(path: string): string {
  return path === "/" ? PUBLIC_SITE_URL : `${PUBLIC_SITE_URL}${path}`;
}

export function socialMetadata(path: string, title: string, description: string): Metadata {
  const url = pageUrl(path);
  return {
    ...canonical(path),
    title,
    description,
    openGraph: {
      type: "website",
      url,
      title,
      description,
      images: [
        {
          url: OG_IMAGE_URL,
          width: 1200,
          height: 630,
          type: "image/png",
          alt: OG_IMAGE_ALT,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [OG_IMAGE_URL],
    },
  };
}

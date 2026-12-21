export const PUBLIC_SITE_URL = "https://commissary-directory.apps.grok.bot";

export function siteUrl(): string {
  return PUBLIC_SITE_URL;
}

export function canonical(path: string): { alternates: { canonical: string } } {
  return { alternates: { canonical: path } };
}

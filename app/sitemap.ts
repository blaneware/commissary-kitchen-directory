import type { MetadataRoute } from "next";
import { kitchens, listCities, listStates, rules } from "@/lib/data";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteUrl();
  const staticRoutes = ["", "/kitchens", "/states", "/rules", "/tools", "/list-your-kitchen", "/featured", "/about"];
  return [
    ...staticRoutes.map((path) => ({ url: `${base}${path}`, changeFrequency: "weekly" as const, priority: path === "" ? 1 : 0.7 })),
    ...kitchens.map((kitchen) => ({
      url: `${base}/kitchens/${kitchen.slug}`,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
    ...listStates().map((state) => ({
      url: `${base}/states/${state.slug}`,
      changeFrequency: "weekly" as const,
      priority: 0.6,
    })),
    ...listCities().map((city) => ({
      url: `${base}/cities/${city.stateSlug}/${city.citySlug}`,
      changeFrequency: "weekly" as const,
      priority: 0.6,
    })),
    ...rules.map((rule) => ({
      url: `${base}/rules/${rule.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.5,
    })),
  ];
}

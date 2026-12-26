import kitchensJson from "@/data/kitchens.json";
import rulesJson from "@/data/rules.json";
import affiliatesJson from "@/data/affiliates.json";
import { slugify } from "./labels";
import type { AffiliateConfig, Kitchen, Rulebook } from "./types";

export const kitchens = kitchensJson as Kitchen[];
export const rules = rulesJson as Rulebook[];
export const affiliates = affiliatesJson as AffiliateConfig;

export function getKitchen(slug: string): Kitchen | undefined {
  return kitchens.find((kitchen) => kitchen.slug === slug);
}

export function getRule(slug: string): Rulebook | undefined {
  return rules.find((rule) => rule.slug === slug);
}

export function rulesForKitchen(kitchen: Kitchen): Rulebook[] {
  return kitchen.ruleIds
    .map((id) => rules.find((rule) => rule.id === id))
    .filter((rule): rule is Rulebook => Boolean(rule));
}

export function rulesForCity(city: string, state: string, stateName: string): Rulebook[] {
  return rules.filter((rule) => {
    if (rule.cities.includes(city)) return true;
    const statewide = rule.jurisdiction === stateName || rule.jurisdiction === state;
    return statewide && rule.states.includes(state);
  });
}

export function stateSlug(kitchen: Kitchen): string {
  return slugify(kitchen.stateName);
}

export function citySlug(kitchen: Kitchen): string {
  return slugify(kitchen.city);
}

export function kitchensInState(stateSlugValue: string): Kitchen[] {
  return kitchens.filter((kitchen) => stateSlug(kitchen) === stateSlugValue);
}

export function kitchensInCity(stateSlugValue: string, citySlugValue: string): Kitchen[] {
  return kitchens.filter(
    (kitchen) => stateSlug(kitchen) === stateSlugValue && citySlug(kitchen) === citySlugValue,
  );
}

export function listStates(): { slug: string; name: string; abbr: string; count: number }[] {
  const map = new Map<string, { slug: string; name: string; abbr: string; count: number }>();
  for (const kitchen of kitchens) {
    const slug = stateSlug(kitchen);
    const current = map.get(slug);
    if (current) current.count += 1;
    else map.set(slug, { slug, name: kitchen.stateName, abbr: kitchen.state, count: 1 });
  }
  return [...map.values()].sort((a, b) => a.name.localeCompare(b.name));
}

export function listCities(): {
  stateSlug: string;
  citySlug: string;
  city: string;
  state: string;
  stateName: string;
  metro: string;
  count: number;
}[] {
  const map = new Map<
    string,
    {
      stateSlug: string;
      citySlug: string;
      city: string;
      state: string;
      stateName: string;
      metro: string;
      count: number;
    }
  >();
  for (const kitchen of kitchens) {
    const key = `${stateSlug(kitchen)}/${citySlug(kitchen)}`;
    const current = map.get(key);
    if (current) current.count += 1;
    else {
      map.set(key, {
        stateSlug: stateSlug(kitchen),
        citySlug: citySlug(kitchen),
        city: kitchen.city,
        state: kitchen.state,
        stateName: kitchen.stateName,
        metro: kitchen.metro,
        count: 1,
      });
    }
  }
  return [...map.values()].sort((a, b) => a.city.localeCompare(b.city) || a.state.localeCompare(b.state));
}

export function listMetros(): string[] {
  return [...new Set(kitchens.map((kitchen) => kitchen.metro))].sort((a, b) => a.localeCompare(b));
}

export function affiliateHref(tool: { url: string; referralUrl: string }): string {
  const candidate = tool.referralUrl.trim() || tool.url;
  return candidate.startsWith("https://") ? candidate : tool.url;
}

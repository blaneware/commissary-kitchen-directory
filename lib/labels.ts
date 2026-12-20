import type { Amenity, AvailabilityStatus, KitchenType, PricingModel } from "./types";

export const TYPE_LABELS: Record<KitchenType, string> = {
  "food-truck": "Food truck commissary",
  bakery: "Commercial bakery",
  catering: "Catering",
  ghost: "Ghost / delivery kitchen",
};

export const PRICING_LABELS: Record<PricingModel, string> = {
  hourly: "Hourly",
  monthly: "Monthly membership",
  dedicated: "Dedicated station",
};

export const AMENITY_LABELS: Record<Amenity, string> = {
  "food-truck-parking": "Food truck parking",
  storage: "Cold / dry storage",
  "gray-water": "Grease trap / gray water dump",
  "access-24-7": "24/7 access",
};

export const AVAILABILITY_LABELS: Record<AvailabilityStatus, string> = {
  openings: "Openings",
  waitlist: "Waitlist",
  unknown: "Not published",
};

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

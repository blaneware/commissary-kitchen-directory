export type KitchenType = "food-truck" | "bakery" | "catering" | "ghost";
export type PricingModel = "hourly" | "monthly" | "dedicated";
export type Amenity = "food-truck-parking" | "storage" | "gray-water" | "access-24-7";
export type AvailabilityStatus = "openings" | "waitlist" | "unknown";
export type PricingStatus = "verified" | "contact";

export type SourceLink = {
  label: string;
  url: string;
};

export type Kitchen = {
  slug: string;
  name: string;
  city: string;
  state: string;
  stateName: string;
  metro: string;
  address: string;
  postalCode: string;
  website: string;
  phone?: string;
  email?: string;
  types: KitchenType[];
  pricingModels: PricingModel[];
  amenities: Amenity[];
  amenityNotes: string[];
  pricingStatus: PricingStatus;
  pricingSummary: string;
  pricingNotes: string[];
  pricingSourceUrl?: string;
  availability: {
    status: AvailabilityStatus;
    note: string;
    lastVerified: string;
  };
  summary: string;
  restrictions?: string[];
  sources: SourceLink[];
  ruleIds: string[];
};

export type Rulebook = {
  id: string;
  slug: string;
  title: string;
  jurisdiction: string;
  states: string[];
  cities: string[];
  agency: string;
  lastVerified: string;
  highlights: string[];
  sources: SourceLink[];
};

export type AffiliateTool = {
  id: string;
  name: string;
  summary: string;
  url: string;
  referralUrl: string;
};

export type AffiliateConfig = {
  disclosure: string;
  partnerDisclosure: string;
  footerDisclosure: string;
  toastReferralUrl: string;
  tools: AffiliateTool[];
};

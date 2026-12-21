import type { Metadata } from "next";
import { Directory } from "@/components/Directory";
import { kitchens, listMetros } from "@/lib/data";
import { canonical } from "@/lib/site";

export const metadata: Metadata = {
  ...canonical("/kitchens"),
  title: "Shared and commissary kitchens",
  description:
    "Search US shared-use and commissary kitchens by state, metro, kitchen type, pricing model, amenities, and availability.",
};

export default function KitchensPage() {
  return (
    <div className="wrap">
      <section className="hero">
        <p className="eyebrow">Directory</p>
        <h1>Find a licensed kitchen</h1>
        <p className="lede">
          Instant filters run in the browser. Each listing links to a detail page with sources, pricing notes, and local rule highlights.
        </p>
      </section>
      <Directory kitchens={kitchens} metros={listMetros()} />
    </div>
  );
}

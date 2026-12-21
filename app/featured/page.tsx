import type { Metadata } from "next";
import { ListingForm } from "@/components/ListingForm";
import { socialMetadata } from "@/lib/site";

export const metadata: Metadata = {
  ...socialMetadata(
    "/featured",
    "Featured listing inquiry",
    "Ask about a featured kitchen listing. Featured placement is reviewed and labeled.",
  ),
};

export default function FeaturedPage() {
  return (
    <div className="wrap">
      <section className="hero">
        <p className="eyebrow">Featured listing</p>
        <h1>Ask about a featured listing</h1>
        <p className="lede">
          Featured placement is optional and separate from the curated directory. A featured inquiry does not change published rates or availability.
        </p>
      </section>
      <ListingForm defaultType="featured" />
    </div>
  );
}

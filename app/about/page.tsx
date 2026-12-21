import type { Metadata } from "next";
import { kitchens, rules } from "@/lib/data";
import { socialMetadata } from "@/lib/site";

export const metadata: Metadata = {
  ...socialMetadata(
    "/about",
    "About the directory data",
    "How this commissary directory sources kitchens, rates, availability, and local rules.",
  ),
};

export default function AboutPage() {
  return (
    <div className="wrap">
      <section className="hero">
        <p className="eyebrow">About</p>
        <h1>How the listings are sourced</h1>
        <p className="lede">
          The directory currently includes {kitchens.length} kitchens and {rules.length} local rulebooks.
          New kitchens, rate updates, and city rulebooks can be added by editing the JSON files in <code>data/</code>.
        </p>
      </section>
      <section className="panel stack">
        <p>Every kitchen is a real facility with a public website or official listing used as the source.</p>
        <p>A dollar amount appears only when the kitchen publishes it. Otherwise the listing says contact for rates.</p>
        <p>Availability is marked as openings only when the kitchen's own page says space is available. Otherwise the status is unpublished.</p>
        <p>Rule highlights are summaries of official health-department or city sources, with links. They are not a permit determination.</p>
        <p>Listing and featured-inquiry forms store requests for review. They do not automatically change the public directory.</p>
      </section>
    </div>
  );
}

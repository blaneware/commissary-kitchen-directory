import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ToastPartnerCard } from "@/components/ToastPartnerCard";
import { citySlug, getKitchen, kitchens, rulesForKitchen, stateSlug } from "@/lib/data";
import { AMENITY_LABELS, AVAILABILITY_LABELS, PRICING_LABELS, TYPE_LABELS } from "@/lib/labels";
import { socialMetadata } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return kitchens.map((kitchen) => ({ slug: kitchen.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const kitchen = getKitchen(slug);
  if (!kitchen) return { title: "Kitchen not found" };
  return socialMetadata(
    `/kitchens/${kitchen.slug}`,
    `${kitchen.name} in ${kitchen.city}, ${kitchen.state}`,
    `${kitchen.name} is a shared or commissary kitchen at ${kitchen.address}, ${kitchen.city}, ${kitchen.state}. ${kitchen.pricingSummary}. ${kitchen.summary}`,
  );
}

export default async function KitchenPage({ params }: Props) {
  const { slug } = await params;
  const kitchen = getKitchen(slug);
  if (!kitchen) notFound();
  const rulebooks = rulesForKitchen(kitchen);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: kitchen.name,
    url: kitchen.website,
    telephone: kitchen.phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: kitchen.address,
      addressLocality: kitchen.city,
      addressRegion: kitchen.state,
      postalCode: kitchen.postalCode,
      addressCountry: "US",
    },
  };

  return (
    <div className="wrap">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <section className="hero">
        <p className="eyebrow">
          <Link href={`/cities/${stateSlug(kitchen)}/${citySlug(kitchen)}`}>
            {kitchen.city}, {kitchen.state}
          </Link>
        </p>
        <h1>{kitchen.name}</h1>
        <p className="lede">{kitchen.summary}</p>
        <p className="place">
          {kitchen.address}, {kitchen.city}, {kitchen.state} {kitchen.postalCode}
        </p>
        <div className="actions">
          <a className="button" href={kitchen.website} rel="noopener noreferrer">
            Kitchen website
          </a>
          <Link className="button secondary" href="/list-your-kitchen">
            Suggest an update
          </Link>
        </div>
      </section>

      <div className="two">
        <div className="stack">
          <section className="panel">
            <h2>Pricing</h2>
            <p className="price">
              {kitchen.pricingSummary}
              <small>
                {kitchen.pricingStatus === "verified"
                  ? "Verified from the kitchen's published page. Confirm current rates before you book."
                  : "Contact for rates. This directory does not estimate unpublished prices."}
              </small>
            </p>
            <ul className="list">
              {kitchen.pricingNotes.map((note) => (
                <li key={note}>{note}</li>
              ))}
            </ul>
            {kitchen.pricingSourceUrl ? (
              <p>
                <a href={kitchen.pricingSourceUrl} rel="noopener noreferrer">
                  Pricing source
                </a>
              </p>
            ) : null}
          </section>

          <section className="panel">
            <h2>Amenities and notes</h2>
            <div className="pills">
              {kitchen.amenities.map((amenity) => (
                <span className="pill" key={amenity}>
                  {AMENITY_LABELS[amenity]}
                </span>
              ))}
            </div>
            <ul className="list">
              {kitchen.amenityNotes.map((note) => (
                <li key={note}>{note}</li>
              ))}
            </ul>
            {kitchen.restrictions?.length ? (
              <ul className="list">
                {kitchen.restrictions.map((note) => (
                  <li key={note}>{note}</li>
                ))}
              </ul>
            ) : null}
          </section>

          <section className="panel">
            <h2>Local health-department highlights</h2>
            {rulebooks.length === 0 ? (
              <p className="note">
                No local rulebook is attached to this listing yet. Confirm commissary requirements with the county or city health department.
              </p>
            ) : (
              rulebooks.map((rule) => (
                <div key={rule.id}>
                  <h3>
                    <Link href={`/rules/${rule.slug}`}>{rule.title}</Link>
                  </h3>
                  <ul className="list">
                    {rule.highlights.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))
            )}
          </section>
        </div>

        <aside className="stack">
          <section className="panel">
            <h2>At a glance</h2>
            <p>
              <strong>Availability:</strong> {AVAILABILITY_LABELS[kitchen.availability.status]}
            </p>
            <p className="note">{kitchen.availability.note}</p>
            <p className="note">Last verified {kitchen.availability.lastVerified}</p>
            <p>
              <strong>Types:</strong> {kitchen.types.map((type) => TYPE_LABELS[type]).join(", ")}
            </p>
            <p>
              <strong>Pricing models:</strong>{" "}
              {kitchen.pricingModels.length
                ? kitchen.pricingModels.map((model) => PRICING_LABELS[model]).join(", ")
                : "Not published"}
            </p>
            {kitchen.phone ? <p>Phone: {kitchen.phone}</p> : null}
            {kitchen.email ? <p>Email: {kitchen.email}</p> : null}
          </section>
          <section className="panel">
            <h2>Sources</h2>
            <ul className="list">
              {kitchen.sources.map((source) => (
                <li key={source.url}>
                  <a href={source.url} rel="noopener noreferrer">
                    {source.label}
                  </a>
                </li>
              ))}
            </ul>
          </section>
          <ToastPartnerCard compact />
        </aside>
      </div>
    </div>
  );
}

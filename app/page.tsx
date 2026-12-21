import type { Metadata } from "next";
import Link from "next/link";
import { Directory } from "@/components/Directory";
import { ToastPartnerCard } from "@/components/ToastPartnerCard";
import { ToolsModule } from "@/components/ToolsModule";
import { kitchens, listCities, listMetros } from "@/lib/data";
import { socialMetadata } from "@/lib/site";

export const metadata: Metadata = {
  ...socialMetadata(
    "/",
    "US Shared & Commissary Kitchens Directory",
    "Find licensed shared-use and commissary kitchens across the United States, with published rates where kitchens list them, storage and truck amenities, and local health-department rule highlights.",
  ),
};

export default function HomePage() {
  const cities = listCities().slice(0, 8);
  return (
    <div className="wrap">
      <section className="hero">
        <p className="eyebrow">Public directory</p>
        <h1>Shared kitchens, with published rates and local rules.</h1>
        <p className="lede">
          For food truck operators, caterers, pop-up chefs, and bakers looking for a licensed kitchen.
          Search by metro, kitchen type, pricing model, amenities, and availability. Where a kitchen
          does not publish a rate, the listing says the rate is not published.
        </p>
        <div className="actions">
          <Link className="button" href="/kitchens">
            Browse kitchens
          </Link>
          <Link className="button secondary" href="/rules">
            Read local rules
          </Link>
        </div>
      </section>

      <Directory kitchens={kitchens} metros={listMetros()} />

      <section className="section">
        <ToastPartnerCard />
      </section>

      <section className="section">
        <h2>City guides</h2>
        <div className="grid">
          {cities.map((city) => (
            <Link className="card" key={`${city.stateSlug}-${city.citySlug}`} href={`/cities/${city.stateSlug}/${city.citySlug}`}>
              <h3>
                {city.city}, {city.state}
              </h3>
              <p className="place">{city.metro}</p>
              <p>
                {city.count} listed kitchen{city.count === 1 ? "" : "s"}
              </p>
            </Link>
          ))}
        </div>
      </section>

      <ToolsModule compact />
    </div>
  );
}

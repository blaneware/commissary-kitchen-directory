import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { kitchensInCity, listCities, rules } from "@/lib/data";
import { canonical } from "@/lib/site";

type Props = { params: Promise<{ state: string; city: string }> };

export function generateStaticParams() {
  return listCities().map((city) => ({ state: city.stateSlug, city: city.citySlug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { state, city } = await params;
  const kitchens = kitchensInCity(state, city);
  if (kitchens.length === 0) return { title: "City not found" };
  const place = `${kitchens[0].city}, ${kitchens[0].state}`;
  return {
    ...canonical(`/cities/${state}/${city}`),
    title: `Commissary kitchens in ${place}`,
    description: `Shared and commissary kitchens in ${place}, including published rates where available, amenities, and local health-department rule highlights.`,
  };
}

export default async function CityPage({ params }: Props) {
  const { state, city } = await params;
  const kitchens = kitchensInCity(state, city);
  if (kitchens.length === 0) notFound();
  const place = kitchens[0];
  const rulebooks = rules.filter(
    (rule) => rule.cities.includes(place.city) || rule.states.includes(place.state),
  );

  return (
    <div className="wrap">
      <section className="hero">
        <p className="eyebrow">
          <Link href={`/states/${state}`}>{place.stateName}</Link>
        </p>
        <h1>
          Commissary kitchens in {place.city}, {place.state}
        </h1>
        <p className="lede">
          {kitchens.length} curated listing{kitchens.length === 1 ? "" : "s"} for the {place.metro} area.
          Confirm rates and permit rules before you sign a kitchen agreement.
        </p>
      </section>
      <div className="stack">
        {kitchens.map((kitchen) => (
          <Link className="card" key={kitchen.slug} href={`/kitchens/${kitchen.slug}`}>
            <h3>{kitchen.name}</h3>
            <p className="place">{kitchen.address}</p>
            <p>{kitchen.summary}</p>
            <p className="price">{kitchen.pricingSummary}</p>
          </Link>
        ))}
      </div>
      {rulebooks.length ? (
        <section className="section">
          <h2>Local rules</h2>
          <div className="stack">
            {rulebooks.map((rule) => (
              <Link className="card" key={rule.id} href={`/rules/${rule.slug}`}>
                <h3>{rule.title}</h3>
                <p>{rule.highlights[0]}</p>
              </Link>
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}

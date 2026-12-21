import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { kitchensInState, listCities, listStates, rules } from "@/lib/data";
import { canonical } from "@/lib/site";

type Props = { params: Promise<{ state: string }> };

export function generateStaticParams() {
  return listStates().map((state) => ({ state: state.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { state } = await params;
  const match = listStates().find((item) => item.slug === state);
  if (!match) return { title: "State not found" };
  return {
    ...canonical(`/states/${match.slug}`),
    title: `Commissary kitchens in ${match.name}`,
    description: `Shared-use and commissary kitchens listed in ${match.name}, with pricing notes and local rule highlights.`,
  };
}

export default async function StatePage({ params }: Props) {
  const { state } = await params;
  const kitchens = kitchensInState(state);
  if (kitchens.length === 0) notFound();
  const stateName = kitchens[0].stateName;
  const abbr = kitchens[0].state;
  const cities = listCities().filter((city) => city.stateSlug === state);
  const rulebooks = rules.filter((rule) => rule.states.includes(abbr));

  return (
    <div className="wrap">
      <section className="hero">
        <p className="eyebrow">State guide</p>
        <h1>Commissary kitchens in {stateName}</h1>
        <p className="lede">
          {kitchens.length} curated listing{kitchens.length === 1 ? "" : "s"} in {stateName}.
        </p>
      </section>
      <div className="grid">
        {cities.map((city) => (
          <Link className="card" key={city.citySlug} href={`/cities/${city.stateSlug}/${city.citySlug}`}>
            <h3>{city.city}</h3>
            <p>
              {city.count} kitchen{city.count === 1 ? "" : "s"}
            </p>
          </Link>
        ))}
      </div>
      <section className="section">
        <h2>Listed kitchens</h2>
        <div className="stack">
          {kitchens.map((kitchen) => (
            <Link className="card" key={kitchen.slug} href={`/kitchens/${kitchen.slug}`}>
              <h3>{kitchen.name}</h3>
              <p className="place">
                {kitchen.city}, {kitchen.state}
              </p>
              <p>{kitchen.pricingSummary}</p>
            </Link>
          ))}
        </div>
      </section>
      {rulebooks.length ? (
        <section className="section">
          <h2>Local rules</h2>
          <div className="stack">
            {rulebooks.map((rule) => (
              <Link className="card" key={rule.id} href={`/rules/${rule.slug}`}>
                <h3>{rule.title}</h3>
                <p className="note">{rule.agency}</p>
              </Link>
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}

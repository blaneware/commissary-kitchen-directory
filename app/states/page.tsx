import type { Metadata } from "next";
import Link from "next/link";
import { listStates } from "@/lib/data";
import { socialMetadata } from "@/lib/site";

export const metadata: Metadata = {
  ...socialMetadata(
    "/states",
    "Commissary kitchens by state",
    "Browse shared-use and commissary kitchens by US state.",
  ),
};

export default function StatesPage() {
  const states = listStates();
  return (
    <div className="wrap">
      <section className="hero">
        <p className="eyebrow">States</p>
        <h1>Kitchens by state</h1>
        <p className="lede">Each state page lists the curated kitchens currently in the directory.</p>
      </section>
      <div className="grid">
        {states.map((state) => (
          <Link className="card" key={state.slug} href={`/states/${state.slug}`}>
            <h3>{state.name}</h3>
            <p>
              {state.count} kitchen{state.count === 1 ? "" : "s"}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}

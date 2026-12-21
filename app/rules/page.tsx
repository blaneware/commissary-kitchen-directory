import type { Metadata } from "next";
import Link from "next/link";
import { ToastPartnerCard } from "@/components/ToastPartnerCard";
import { rules } from "@/lib/data";
import { canonical } from "@/lib/site";

export const metadata: Metadata = {
  ...canonical("/rules"),
  title: "Local commissary and health-department rules",
  description:
    "Highlights from official commissary and mobile-food rules for major US cities and states, with links to the source agencies.",
};

export default function RulesPage() {
  return (
    <div className="wrap">
      <section className="hero">
        <p className="eyebrow">Rulebooks</p>
        <h1>Local commissary rules</h1>
        <p className="lede">
          These are short highlights from official sources, checked on December 20, 2026. They are not legal advice.
          Permit rules change, and the health department decides what your operation needs.
        </p>
      </section>
      <div className="stack">
        {rules.map((rule) => (
          <Link className="card" key={rule.id} href={`/rules/${rule.slug}`}>
            <h3>{rule.title}</h3>
            <p className="place">{rule.agency}</p>
            <p>{rule.highlights[0]}</p>
          </Link>
        ))}
      </div>
      <section className="section">
        <ToastPartnerCard />
      </section>
    </div>
  );
}

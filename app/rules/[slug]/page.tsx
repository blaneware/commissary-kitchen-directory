import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ToastPartnerCard } from "@/components/ToastPartnerCard";
import { getRule, kitchens, rules } from "@/lib/data";
import { canonical } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return rules.map((rule) => ({ slug: rule.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const rule = getRule(slug);
  if (!rule) return { title: "Rulebook not found" };
  return {
    ...canonical(`/rules/${rule.slug}`),
    title: rule.title,
    description: `${rule.agency}: ${rule.highlights[0]}`,
  };
}

export default async function RulePage({ params }: Props) {
  const { slug } = await params;
  const rule = getRule(slug);
  if (!rule) notFound();
  const related = kitchens.filter((kitchen) => kitchen.ruleIds.includes(rule.id));

  return (
    <div className="wrap">
      <section className="hero">
        <p className="eyebrow">{rule.jurisdiction}</p>
        <h1>{rule.title}</h1>
        <p className="lede">{rule.agency}. Last checked {rule.lastVerified}.</p>
      </section>
      <section className="panel">
        <h2>Highlights</h2>
        <ul className="list">
          {rule.highlights.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>
      <section className="section">
        <h2>Official sources</h2>
        <ul className="list">
          {rule.sources.map((source) => (
            <li key={source.url}>
              <a href={source.url} rel="noopener noreferrer">
                {source.label}
              </a>
            </li>
          ))}
        </ul>
      </section>
      {related.length ? (
        <section className="section">
          <h2>Kitchens in this rulebook</h2>
          <div className="stack">
            {related.map((kitchen) => (
              <Link className="card" key={kitchen.slug} href={`/kitchens/${kitchen.slug}`}>
                <h3>{kitchen.name}</h3>
                <p className="place">
                  {kitchen.city}, {kitchen.state}
                </p>
              </Link>
            ))}
          </div>
        </section>
      ) : null}
      <section className="section">
        <ToastPartnerCard />
      </section>
    </div>
  );
}

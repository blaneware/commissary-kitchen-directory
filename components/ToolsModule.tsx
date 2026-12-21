import { affiliateHref, affiliates } from "@/lib/data";

export function ToolsModule({ compact = false }: { compact?: boolean }) {
  return (
    <section className="section" aria-labelledby="tools-heading">
      <p className="eyebrow">Tools for food entrepreneurs</p>
      <h2 id="tools-heading">Ordering, payments, and service software</h2>
      {!compact ? (
        <p className="lede">
          Optional tools for operators who already have a kitchen and need a way to take orders or payments.
        </p>
      ) : null}
      <div className="tools">
        {affiliates.tools.map((tool) => (
          <article className="card" key={tool.id}>
            <h3>{tool.name}</h3>
            <p>{tool.summary}</p>
            <p>
              <a
                href={affiliateHref(tool)}
                target={tool.referralUrl ? "_blank" : undefined}
                rel={tool.referralUrl ? "sponsored noopener noreferrer" : "noopener noreferrer"}
              >
                Visit {tool.name}
              </a>
            </p>
          </article>
        ))}
      </div>
      <p className="banner" style={{ marginTop: 12 }}>
        {affiliates.disclosure}
      </p>
    </section>
  );
}

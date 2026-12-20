import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap">
      <section className="hero">
        <h1>Page not found</h1>
        <p className="lede">That kitchen, city, or rulebook is not in the directory.</p>
        <Link className="button" href="/kitchens">
          Browse kitchens
        </Link>
      </section>
    </div>
  );
}

import type { Metadata } from "next";
import { ListingForm } from "@/components/ListingForm";
import { canonical } from "@/lib/site";

export const metadata: Metadata = {
  ...canonical("/list-your-kitchen"),
  title: "List your kitchen or update availability",
  description:
    "Ask to add a shared or commissary kitchen, or send a rate and availability update for review.",
};

export default function ListKitchenPage() {
  return (
    <div className="wrap">
      <section className="hero">
        <p className="eyebrow">Kitchen operators</p>
        <h1>List your kitchen or update availability</h1>
        <p className="lede">
          Send a new listing or a correction. Requests are stored for review. A kitchen is published only after its public details can be checked.
        </p>
      </section>
      <ListingForm defaultType="list" />
    </div>
  );
}

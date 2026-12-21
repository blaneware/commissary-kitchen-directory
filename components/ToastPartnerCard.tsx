import { affiliates } from "@/lib/data";

const TOAST_REFERRAL_URL = "https://toast.partner-experience.com/r/R-BQTM-YQQZ";

export function ToastPartnerCard({ compact = false }: { compact?: boolean }) {
  return (
    <aside className={compact ? "partner-card compact" : "partner-card"} aria-label="Recommended POS">
      <p className="eyebrow">{compact ? "Launching out of this kitchen?" : "Starting a food business?"}</p>
      <h2>{compact ? "Set up Toast POS — up to $500 off hardware" : "Recommended POS for Food Trucks, Pop-Ups & Ghost Kitchens"}</h2>
      <p>
        {compact
          ? "Toast POS for ordering and payments. Terms apply."
          : "Toast POS covers ordering and payments for food trucks, pop-ups, and ghost kitchens. New US food businesses referred through our link can get up to $500 off Toast hardware. Terms apply."}
      </p>
      <a className="button" href={TOAST_REFERRAL_URL} target="_blank" rel="sponsored noopener noreferrer">
        {compact ? "Set up Toast POS" : "See Toast POS"}
      </a>
      <p className="partner-disclosure">{affiliates.partnerDisclosure}</p>
    </aside>
  );
}

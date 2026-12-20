import type { Metadata } from "next";
import { ToolsModule } from "@/components/ToolsModule";

export const metadata: Metadata = {
  title: "Tools for food entrepreneurs",
  description: "Hotplate, Toast, and Square links for food businesses, with a clear referral disclosure.",
};

export default function ToolsPage() {
  return (
    <div className="wrap">
      <ToolsModule />
    </div>
  );
}

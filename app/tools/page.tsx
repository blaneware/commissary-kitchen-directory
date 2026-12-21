import type { Metadata } from "next";
import { ToolsModule } from "@/components/ToolsModule";
import { canonical } from "@/lib/site";

export const metadata: Metadata = {
  ...canonical("/tools"),
  title: "Tools for food entrepreneurs",
  description: "Hotplate, Toast, and Square links for food businesses, with a clear referral disclosure. Toast is a partner link.",
};

export default function ToolsPage() {
  return (
    <div className="wrap">
      <ToolsModule />
    </div>
  );
}

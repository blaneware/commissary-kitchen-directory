import type { Metadata } from "next";
import { ToolsModule } from "@/components/ToolsModule";
import { socialMetadata } from "@/lib/site";

export const metadata: Metadata = {
  ...socialMetadata(
    "/tools",
    "Tools for food entrepreneurs",
    "Hotplate, Toast, and Square links for food businesses, with a clear referral disclosure. Toast is a partner link.",
  ),
};

export default function ToolsPage() {
  return (
    <div className="wrap">
      <ToolsModule />
    </div>
  );
}

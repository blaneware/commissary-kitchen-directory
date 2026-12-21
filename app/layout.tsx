import type { Metadata } from "next";
import Link from "next/link";
import { affiliates } from "@/lib/data";
import { siteUrl, socialMetadata } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  description:
    "Find licensed shared-use and commissary kitchens across the United States, with published rates where kitchens list them, storage and truck amenities, and local health-department rule highlights.",
  ...socialMetadata(
    "/",
    "US Shared & Commissary Kitchens Directory",
    "Find licensed shared-use and commissary kitchens across the United States, with published rates where kitchens list them, storage and truck amenities, and local health-department rule highlights.",
  ),
  title: {
    default: "US Shared & Commissary Kitchens Directory",
    template: "%s · Commissary Directory",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="site-header">
          <div className="wrap header-row">
            <Link className="brand" href="/">
              Commissary Directory
              <span>Shared kitchens · rates · local rules</span>
            </Link>
            <nav className="nav" aria-label="Primary">
              <Link href="/kitchens">Kitchens</Link>
              <Link href="/states">States</Link>
              <Link href="/rules">Local rules</Link>
              <Link href="/tools">Tools</Link>
              <Link href="/list-your-kitchen">List a kitchen</Link>
              <a href="mailto:bwareracing@gmail.com?subject=Commissary%20Directory%20Featured%20Listing">
                Get Featured / Partner With Us
              </a>
            </nav>
          </div>
        </header>
        <main>{children}</main>
        <footer className="site-footer">
          <div className="wrap footer-grid">
            <div>
              <strong>Commissary Directory</strong>
              <p>
                A curated public directory of genuine US shared-use and commissary kitchens.
                Rates appear only when a kitchen publishes them. Always confirm pricing,
                availability, and permit rules with the kitchen and the local health department.
              </p>
            </div>
            <div>
              <Link href="/featured">Featured listing</Link>
              <br />
              <a href="mailto:bwareracing@gmail.com?subject=Commissary%20Directory%20Featured%20Listing">
                Get Featured / Partner With Us
              </a>
              <br />
              <Link href="/about">About the data</Link>
              <br />
              <Link href="/list-your-kitchen">Update availability</Link>
            </div>
            <div>
              <Link href="/rules">Health department rulebooks</Link>
              <br />
              <Link href="/tools">Tools for food entrepreneurs</Link>
            </div>
          </div>
          <p className="wrap footer-disclosure">{affiliates.footerDisclosure}</p>
        </footer>
      </body>
    </html>
  );
}

# Commissary Directory

A public directory of genuine US shared-use and commissary kitchens, with published rates where kitchens list them, amenities, availability notes, and local health-department rule highlights.

## Data

Kitchen records live in `data/kitchens.json`. Local rulebooks live in `data/rules.json`. Affiliate tools and referral URLs live in `data/affiliates.json`. The Toast Advocates referral URL is `toastReferralUrl` and must stay exactly `https://toast.partner-experience.com/r/R-BQTM-YQQZ`.

To add or update a kitchen:

1. Confirm the facility on its own website or an official source.
2. Copy rates only from a published kitchen page. If no rate is published, set `pricingStatus` to `contact` and `pricingSummary` to `Contact for rates`.
3. Set `availability.lastVerified` to the date you checked the source.
4. Run `npm run validate-data`.

Do not invent kitchens, prices, or openings.

## Local development

```bash
npm install
env -u DATABASE_URL npm run dev
```

The app listens on port 4317. Listing requests use Postgres when `DATABASE_URL` is set, and a local PGlite database otherwise.

Set `SITE_URL` to the public origin, with no trailing slash, so canonical tags, `robots.txt`, and the sitemap use that host. If it is unset, those files use `http://127.0.0.1:4317`.

## Production build

```bash
npm run build
env -u DATABASE_URL npm start
```

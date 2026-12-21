import { readFile } from "node:fs/promises";

const kitchens = JSON.parse(await readFile("data/kitchens.json", "utf8"));
const rules = JSON.parse(await readFile("data/rules.json", "utf8"));
const affiliates = JSON.parse(await readFile("data/affiliates.json", "utf8"));

const ruleIds = new Set(rules.map((rule) => rule.id));
const slugs = new Set();
const errors = [];

for (const kitchen of kitchens) {
  if (slugs.has(kitchen.slug)) errors.push(`duplicate slug ${kitchen.slug}`);
  slugs.add(kitchen.slug);
  for (const field of ["name", "city", "state", "address", "website", "summary", "pricingSummary"]) {
    if (!kitchen[field]) errors.push(`${kitchen.slug} missing ${field}`);
  }
  if (!/^https:\/\//.test(kitchen.website)) errors.push(`${kitchen.slug} website must be https`);
  if (!kitchen.availability?.lastVerified) errors.push(`${kitchen.slug} missing lastVerified`);
  if (kitchen.pricingStatus === "verified" && !kitchen.pricingSourceUrl) {
    errors.push(`${kitchen.slug} verified pricing needs a source URL`);
  }
  if (kitchen.pricingStatus === "contact" && /\$\d/.test(kitchen.pricingSummary)) {
    errors.push(`${kitchen.slug} contact pricing should not show a dollar amount`);
  }
  for (const id of kitchen.ruleIds ?? []) {
    if (!ruleIds.has(id)) errors.push(`${kitchen.slug} unknown rule ${id}`);
  }
}

if (!affiliates.disclosure || !Array.isArray(affiliates.tools) || affiliates.tools.length < 3) {
  errors.push("affiliates.json is incomplete");
}
if (affiliates.toastReferralUrl !== "https://toast.partner-experience.com/r/R-BQTM-YQQZ") {
  errors.push("toastReferralUrl must stay the exact Toast Advocates referral URL");
}
if (!affiliates.partnerDisclosure || !affiliates.footerDisclosure) {
  errors.push("affiliate disclosures are required");
}
const toast = affiliates.tools.find((tool) => tool.id === "toast");
if (!toast || toast.referralUrl !== affiliates.toastReferralUrl) {
  errors.push("Toast tool referralUrl must match toastReferralUrl");
}

if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}

console.log(`validate-data: ${kitchens.length} kitchens, ${rules.length} rulebooks`);

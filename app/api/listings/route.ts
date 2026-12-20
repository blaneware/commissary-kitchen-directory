import { sql } from "@/lib/db";

const TYPES = new Set(["list", "update", "featured"]);
const hits = new Map<string, number[]>();

function clientKey(request: Request): string {
  return request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
}

function limited(key: string): boolean {
  const now = Date.now();
  const windowMs = 60 * 60 * 1000;
  if (hits.size > 500) {
    for (const [storedKey, times] of hits) {
      const recentTimes = times.filter((time) => now - time < windowMs);
      if (recentTimes.length === 0) hits.delete(storedKey);
      else hits.set(storedKey, recentTimes);
    }
  }
  const recent = (hits.get(key) ?? []).filter((time) => now - time < windowMs);
  if (recent.length >= 8) {
    hits.set(key, recent);
    return true;
  }
  recent.push(now);
  hits.set(key, recent);
  return false;
}

function clean(value: unknown, max: number): string {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

function safeWebsite(value: string): string | null {
  if (!value) return "";
  try {
    const url = new URL(value);
    if (url.protocol !== "https:" && url.protocol !== "http:") return null;
    return url.toString();
  } catch {
    return null;
  }
}

export async function POST(request: Request) {
  if (limited(clientKey(request))) {
    return Response.json({ error: "Too many requests. Try again later." }, { status: 429 });
  }

  const length = Number(request.headers.get("content-length") || "0");
  if (Number.isFinite(length) && length > 20_000) {
    return Response.json({ error: "That request is too large." }, { status: 413 });
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return Response.json({ error: "Send the form as JSON." }, { status: 400 });
  }

  if (clean(body.company, 80)) {
    return Response.json({ ok: true });
  }

  const requestType = clean(body.requestType, 20);
  const kitchenName = clean(body.kitchenName, 160);
  const city = clean(body.city, 80);
  const state = clean(body.state, 40);
  const contactName = clean(body.contactName, 120);
  const email = clean(body.email, 160).toLowerCase();
  const phone = clean(body.phone, 40);
  const website = safeWebsite(clean(body.website, 300));
  const availabilityNote = clean(body.availabilityNote, 300);
  const message = clean(body.message, 4000);

  if (!TYPES.has(requestType)) {
    return Response.json({ error: "Choose a request type." }, { status: 400 });
  }
  if (!kitchenName || !city || !state || !contactName || !message) {
    return Response.json({ error: "Kitchen, city, state, name, and details are required." }, { status: 400 });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return Response.json({ error: "Enter a valid email address." }, { status: 400 });
  }
  if (website === null) {
    return Response.json({ error: "Website must be an http or https URL." }, { status: 400 });
  }

  await sql(
    `insert into listing_requests
      (request_type, kitchen_name, city, state, contact_name, email, phone, website, availability_note, message)
     values ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)`,
    [requestType, kitchenName, city, state, contactName, email, phone, website, availabilityNote, message],
  );

  return Response.json({ ok: true });
}

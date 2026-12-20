"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { AMENITY_LABELS, AVAILABILITY_LABELS, PRICING_LABELS, TYPE_LABELS } from "@/lib/labels";
import type { Amenity, AvailabilityStatus, Kitchen, KitchenType, PricingModel } from "@/lib/types";

const TYPES = Object.keys(TYPE_LABELS) as KitchenType[];
const MODELS = Object.keys(PRICING_LABELS) as PricingModel[];
const AMENITIES = Object.keys(AMENITY_LABELS) as Amenity[];
const STATUSES = Object.keys(AVAILABILITY_LABELS) as AvailabilityStatus[];

function toggle<T>(list: T[], value: T): T[] {
  return list.includes(value) ? list.filter((item) => item !== value) : [...list, value];
}

export function Directory({
  kitchens,
  metros,
  initialQuery = "",
}: {
  kitchens: Kitchen[];
  metros: string[];
  initialQuery?: string;
}) {
  const [query, setQuery] = useState(initialQuery);
  const [metro, setMetro] = useState("");
  const [state, setState] = useState("");
  const [types, setTypes] = useState<KitchenType[]>([]);
  const [models, setModels] = useState<PricingModel[]>([]);
  const [amenities, setAmenities] = useState<Amenity[]>([]);
  const [availability, setAvailability] = useState<AvailabilityStatus[]>([]);
  const [verifiedOnly, setVerifiedOnly] = useState(false);

  const states = useMemo(
    () =>
      [...new Map(kitchens.map((kitchen) => [kitchen.state, kitchen.stateName])).entries()].sort((a, b) =>
        a[1].localeCompare(b[1]),
      ),
    [kitchens],
  );

  const lastCheck = useMemo(
    () => kitchens.reduce((latest, kitchen) => (kitchen.availability.lastVerified > latest ? kitchen.availability.lastVerified : latest), ""),
    [kitchens],
  );

  const results = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return kitchens.filter((kitchen) => {
      const haystack = [
        kitchen.name,
        kitchen.city,
        kitchen.state,
        kitchen.stateName,
        kitchen.metro,
        kitchen.address,
        kitchen.summary,
      ]
        .join(" ")
        .toLowerCase();
      if (needle && !haystack.includes(needle)) return false;
      if (metro && kitchen.metro !== metro) return false;
      if (state && kitchen.state !== state) return false;
      if (types.length && !types.some((type) => kitchen.types.includes(type))) return false;
      if (models.length && !models.some((model) => kitchen.pricingModels.includes(model))) return false;
      if (amenities.length && !amenities.every((amenity) => kitchen.amenities.includes(amenity))) return false;
      if (availability.length && !availability.includes(kitchen.availability.status)) return false;
      if (verifiedOnly && kitchen.pricingStatus !== "verified") return false;
      return true;
    });
  }, [kitchens, query, metro, state, types, models, amenities, availability, verifiedOnly]);

  return (
    <div>
      <div className="panel">
        <div className="search-row">
          <label className="field">
            <span>Search</span>
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Kitchen, city, metro, or address"
              aria-label="Search kitchens"
            />
          </label>
          <label className="field">
            <span>Metro area</span>
            <select value={metro} onChange={(event) => setMetro(event.target.value)} aria-label="Filter by metro">
              <option value="">All metros</option>
              {metros.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>
        </div>
        <div className="filters">
          <label className="field">
            <span>State</span>
            <select value={state} onChange={(event) => setState(event.target.value)} aria-label="Filter by state">
              <option value="">All states</option>
              {states.map(([abbr, name]) => (
                <option key={abbr} value={abbr}>
                  {name}
                </option>
              ))}
            </select>
          </label>
          <div className="filter-group">
            <span>Kitchen type</span>
            <div className="checks">
              {TYPES.map((type) => (
                <label className="check" key={type}>
                  <input
                    type="checkbox"
                    checked={types.includes(type)}
                    onChange={() => setTypes((current) => toggle(current, type))}
                  />
                  {TYPE_LABELS[type]}
                </label>
              ))}
            </div>
          </div>
          <div className="filter-group">
            <span>Pricing model</span>
            <div className="checks">
              {MODELS.map((model) => (
                <label className="check" key={model}>
                  <input
                    type="checkbox"
                    checked={models.includes(model)}
                    onChange={() => setModels((current) => toggle(current, model))}
                  />
                  {PRICING_LABELS[model]}
                </label>
              ))}
            </div>
          </div>
          <div className="filter-group">
            <span>Availability</span>
            <div className="checks">
              {STATUSES.map((status) => (
                <label className="check" key={status}>
                  <input
                    type="checkbox"
                    checked={availability.includes(status)}
                    onChange={() => setAvailability((current) => toggle(current, status))}
                  />
                  {AVAILABILITY_LABELS[status]}
                </label>
              ))}
            </div>
          </div>
        </div>
        <div className="filter-group" style={{ marginTop: 12 }}>
          <span>Amenities</span>
          <div className="checks">
            {AMENITIES.map((amenity) => (
              <label className="check" key={amenity}>
                <input
                  type="checkbox"
                  checked={amenities.includes(amenity)}
                  onChange={() => setAmenities((current) => toggle(current, amenity))}
                />
                {AMENITY_LABELS[amenity]}
              </label>
            ))}
            <label className="check">
              <input
                type="checkbox"
                checked={verifiedOnly}
                onChange={() => setVerifiedOnly((current) => !current)}
              />
              Published rates only
            </label>
          </div>
        </div>
      </div>

      <div className="results-meta">
        <span>
          {results.length} kitchen{results.length === 1 ? "" : "s"}
        </span>
        <span>Last directory check: {lastCheck}</span>
      </div>

      {results.length === 0 ? (
        <p className="banner">No kitchens match those filters. Clear a filter or search a nearby metro.</p>
      ) : (
        <div className="grid">
          {results.map((kitchen) => (
            <Link className="card" key={kitchen.slug} href={`/kitchens/${kitchen.slug}`}>
              <div className="card-top">
                <h3>{kitchen.name}</h3>
                <span className={`status-${kitchen.availability.status === "openings" ? "open" : kitchen.availability.status === "waitlist" ? "wait" : "unknown"}`}>
                  {kitchen.availability.status === "unknown" ? "Availability not published" : AVAILABILITY_LABELS[kitchen.availability.status]}
                </span>
              </div>
              <p className="place">
                {kitchen.city}, {kitchen.state} · {kitchen.metro}
              </p>
              <p>{kitchen.summary}</p>
              <div className="pills">
                {kitchen.types.map((type) => (
                  <span className="pill" key={type}>
                    {TYPE_LABELS[type]}
                  </span>
                ))}
              </div>
              <p className="price">
                {kitchen.pricingSummary}
                <small>
                  {kitchen.pricingStatus === "verified" ? "Published rate, confirm with kitchen" : "Rate not published"}
                  {" · "}
                  Checked {kitchen.availability.lastVerified}
                </small>
              </p>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

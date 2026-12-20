"use client";

import { FormEvent, useState } from "react";

export function ListingForm({ defaultType }: { defaultType: "list" | "update" | "featured" }) {
  const [status, setStatus] = useState<"idle" | "saving" | "ok" | "error">("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    setStatus("saving");
    setMessage("");
    try {
      const response = await fetch("/api/listings", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          requestType: data.get("requestType"),
          kitchenName: data.get("kitchenName"),
          city: data.get("city"),
          state: data.get("state"),
          contactName: data.get("contactName"),
          email: data.get("email"),
          phone: data.get("phone"),
          website: data.get("website"),
          availabilityNote: data.get("availabilityNote"),
          message: data.get("message"),
          company: data.get("company"),
        }),
      });
      const payload = (await response.json()) as { error?: string };
      if (!response.ok) {
        setStatus("error");
        setMessage(payload.error || "The request could not be saved.");
        return;
      }
      form.reset();
      setStatus("ok");
      setMessage("Request saved. It will be reviewed before any directory change.");
    } catch {
      setStatus("error");
      setMessage("The request could not be saved. Try again.");
    }
  }

  return (
    <form className="form panel" onSubmit={onSubmit}>
      <label className="field">
        <span>Request type</span>
        <select name="requestType" defaultValue={defaultType}>
          <option value="list">List a kitchen</option>
          <option value="update">Update availability or rates</option>
          <option value="featured">Featured listing inquiry</option>
        </select>
      </label>
      <label className="field">
        <span>Kitchen name</span>
        <input name="kitchenName" required maxLength={160} />
      </label>
      <div className="search-row">
        <label className="field">
          <span>City</span>
          <input name="city" required maxLength={80} />
        </label>
        <label className="field">
          <span>State</span>
          <input name="state" required maxLength={40} />
        </label>
      </div>
      <label className="field">
        <span>Your name</span>
        <input name="contactName" required maxLength={120} />
      </label>
      <label className="field">
        <span>Email</span>
        <input name="email" type="email" required maxLength={160} />
      </label>
      <label className="field">
        <span>Phone</span>
        <input name="phone" maxLength={40} />
      </label>
      <label className="field">
        <span>Website</span>
        <input name="website" type="url" maxLength={300} placeholder="https://" />
      </label>
      <label className="field">
        <span>Availability or rate note</span>
        <input name="availabilityNote" maxLength={300} placeholder="Openings, waitlist, or published rate change" />
      </label>
      <label className="field">
        <span>Details</span>
        <textarea name="message" required maxLength={4000} />
      </label>
      <label className="hp" aria-hidden="true">
        Company
        <input name="company" tabIndex={-1} autoComplete="off" />
      </label>
      <p className="note">
        Submissions are stored for review. Do not send payment details. A listing is added only after the kitchen and its public information can be verified.
      </p>
      <button className="button" type="submit" disabled={status === "saving"}>
        {status === "saving" ? "Saving…" : "Send request"}
      </button>
      {message ? <p className={status === "ok" ? "ok" : "err"}>{message}</p> : null}
    </form>
  );
}

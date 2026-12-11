"use client";

import { useId, useState, type FormEvent } from "react";
import { track } from "@/lib/track";

const NEEDS = ["Website", "Branding", "Strategy", "Campaigns", "Not sure yet"];

const input =
  "w-full rounded-[12px] border bg-[#fafafa] px-4 py-3.5 text-[16px] leading-[1.2] text-black outline-none transition-colors placeholder:text-black/45 focus:border-brand focus:bg-white";

/**
 * Short on-page enquiry form for the landing page. Only name + email are
 * required — the fewer fields, the more people finish it.
 */
export default function LeadForm({
  cta = "Book My Free Call",
  compact = false,
  needs: options = NEEDS,
  needsLabel = "What do you need?",
  tag = "Landing page — free call request",
  emailLabel = "Work email",
  business = false,
  trust = ["Free, no obligation", "No spam, ever"],
}: {
  cta?: string;
  compact?: boolean;
  /** Pill choices; defaults to the agency services. */
  needs?: string[];
  needsLabel?: string;
  /** Prefixed to the message so you can tell which page a lead came from. */
  tag?: string;
  emailLabel?: string;
  /** Adds Company (required) and Phone / WhatsApp (optional) — for B2B demo requests. */
  business?: boolean;
  /** Short reassurance lines under the button. */
  trust?: string[];
}) {
  const uid = useId();
  const [needs, setNeeds] = useState<string[]>([]);
  const [errors, setErrors] = useState<{ name?: string; email?: string; company?: string }>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");
  const [first, setFirst] = useState("");

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const found: typeof errors = {};
    if (!name) found.name = "Please tell us your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) found.email = "We need a valid email to reply.";
    const company = String(data.get("company") ?? "").trim();
    const phone = String(data.get("phone") ?? "").trim();
    if (business && !company) found.company = "Which business is this for?";
    setErrors(found);
    if (Object.keys(found).length) return;

    const note = String(data.get("note") ?? "").trim();
    setStatus("sending");
    setFirst(name.split(" ")[0]);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          company,
          services: needs.join(", "),
          website: data.get("website"),
          // the API wants a message; landing-page leads often skip it
          message: `[${tag}]\n${phone ? `Phone / WhatsApp: ${phone}\n` : ""}${note || "No extra details given."}`,
        }),
      });
      const json = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (!res.ok || !json.ok) throw new Error(json.error || "Something went wrong.");
      track("generate_lead", { form: tag, has_phone: !!phone });
      setStatus("sent");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
      setStatus("error");
    }
  };

  if (status === "sent") {
    return (
      <div role="status" className="flex flex-col items-start gap-4 py-6">
        <span className="flex size-14 items-center justify-center rounded-full bg-brand">
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden>
            <path d="M5 12.5l4.5 4.5L19 7.5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        <p className="font-display text-[48px] leading-none text-black uppercase">Thanks, {first}!</p>
        <p className="text-[17px] leading-[1.35] text-black/60">
          We’ve got your request and will be in touch shortly to pick a time.
        </p>
      </div>
    );
  }

  const id = (n: string) => `${uid}-${n}`;

  return (
    <form noValidate onSubmit={onSubmit} className="flex flex-col gap-4 text-black">
      <div className={`grid grid-cols-1 gap-4 ${compact ? "" : "sm:grid-cols-2"}`}>
        <div className="flex flex-col gap-1.5">
          <label htmlFor={id("name")} className="text-[14px] font-medium">Your name</label>
          <input
            id={id("name")}
            name="name"
            autoComplete="name"
            placeholder="Jane Doe"
            aria-invalid={!!errors.name}
            className={`${input} ${errors.name ? "border-brand" : "border-black/10"}`}
          />
          {errors.name && <p className="text-[13px] text-brand">{errors.name}</p>}
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor={id("email")} className="text-[14px] font-medium">{emailLabel}</label>
          <input
            id={id("email")}
            name="email"
            type="email"
            autoComplete="email"
            placeholder="jane@company.com"
            aria-invalid={!!errors.email}
            className={`${input} ${errors.email ? "border-brand" : "border-black/10"}`}
          />
          {errors.email && <p className="text-[13px] text-brand">{errors.email}</p>}
        </div>
        {business && (
          <>
            <div className="flex flex-col gap-1.5">
              <label htmlFor={id("company")} className="text-[14px] font-medium">Company</label>
              <input
                id={id("company")}
                name="company"
                autoComplete="organization"
                placeholder="Your distribution company"
                aria-invalid={!!errors.company}
                className={`${input} ${errors.company ? "border-brand" : "border-black/10"}`}
              />
              {errors.company && <p className="text-[13px] text-brand">{errors.company}</p>}
            </div>
            <div className="flex flex-col gap-1.5">
              <label htmlFor={id("phone")} className="text-[14px] font-medium">
                Phone / WhatsApp <span className="font-normal text-black/50">(optional)</span>
              </label>
              <input
                id={id("phone")}
                name="phone"
                type="tel"
                autoComplete="tel"
                placeholder="+1 555 123 4567"
                className={`${input} border-black/10`}
              />
            </div>
          </>
        )}
      </div>

      <fieldset className="flex flex-col gap-2.5">
        <legend className="mb-2 text-[14px] font-medium">
          {needsLabel} <span className="font-normal text-black/50">(pick any)</span>
        </legend>
        <div className="flex flex-wrap gap-2">
          {options.map((n) => {
            const on = needs.includes(n);
            return (
              <button
                key={n}
                type="button"
                aria-pressed={on}
                onClick={() => setNeeds((cur) => (on ? cur.filter((x) => x !== n) : [...cur, n]))}
                className={`cursor-pointer rounded-[30px] border px-4 py-2.5 text-[14px] leading-none font-medium transition-colors duration-300 ${
                  on ? "border-brand bg-brand text-white" : "border-black/15 hover:border-brand"
                }`}
              >
                {n}
              </button>
            );
          })}
        </div>
      </fieldset>

      {!compact && (
        <div className="flex flex-col gap-1.5">
          <label htmlFor={id("note")} className="text-[14px] font-medium">
            Anything we should know? <span className="font-normal text-black/50">(optional)</span>
          </label>
          <textarea
            id={id("note")}
            name="note"
            rows={3}
            placeholder="Your website, goals, timeline…"
            className={`${input} resize-none border-black/10`}
          />
        </div>
      )}

      {/* honeypot */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />

      {status === "error" && (
        <p role="alert" className="rounded-[12px] border border-brand/30 bg-brand/5 px-4 py-3 text-[14px] text-brand">
          {error} Your details are still here — just press the button again.
        </p>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="group flex h-14 w-full cursor-pointer items-center justify-center gap-3 rounded-[8px] bg-brand px-6 text-[17px] font-medium text-white transition-colors hover:bg-[#c91f1f] disabled:cursor-wait disabled:opacity-70"
      >
        {status === "sending" ? "Sending…" : cta}
        <svg viewBox="0 0 24 24" className="size-5 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="M5 12h14M13 6l6 6-6 6" />
        </svg>
      </button>
      <p className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-[13px] text-black/55">
        {trust.map((t) => (
          <span key={t}>✓ {t}</span>
        ))}
      </p>
    </form>
  );
}

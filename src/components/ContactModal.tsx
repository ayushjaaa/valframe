/* eslint-disable @next/next/no-img-element */
"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { ArrowButton } from "./ui";

const SERVICES = ["Digital Experience", "Brand Identity", "Brand Strategy", "Tailored Pieces"];
const BUDGETS = ["Under $5k", "$5k – $15k", "$15k – $50k", "$50k+"];

type Errors = Partial<Record<"name" | "email" | "message", string>>;

function validate(data: FormData): Errors {
  const errors: Errors = {};
  const name = String(data.get("name") ?? "").trim();
  const email = String(data.get("email") ?? "").trim();
  const message = String(data.get("message") ?? "").trim();
  if (!name) errors.name = "Please tell us your name.";
  if (!email) errors.email = "We need an email to reply to you.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = "That email doesn’t look right.";
  if (message.length < 10) errors.message = "A few more words about your project, please.";
  return errors;
}

const inputBase =
  "w-full rounded-[12px] border bg-[#fafafa] px-4 py-3.5 text-[16px] leading-[1.2] outline-none transition-colors placeholder:text-black/45 focus:border-brand focus:bg-white";

function Field({
  label,
  error,
  htmlFor,
  optional,
  children,
}: {
  label: string;
  error?: string;
  htmlFor: string;
  optional?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={htmlFor} className="text-[14px] leading-[1.2] font-medium">
        {label} {optional && <span className="font-normal text-black/60">(optional)</span>}
      </label>
      {children}
      {error && (
        <p id={`${htmlFor}-error`} className="text-[13px] leading-[1.2] text-brand">
          {error}
        </p>
      )}
    </div>
  );
}

export default function ContactModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const uid = useId();
  const [errors, setErrors] = useState<Errors>({});
  const [services, setServices] = useState<string[]>([]);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [sentName, setSentName] = useState("");
  const [sendError, setSendError] = useState("");

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.classList.remove("closing");
      dialog.showModal();
      document.documentElement.style.overflow = "hidden";
      return;
    }
    if (!open && dialog.open) {
      // play the exit animation, then actually close
      dialog.classList.add("closing");
      const t = window.setTimeout(() => {
        dialog.classList.remove("closing");
        dialog.close();
        document.documentElement.style.overflow = "";
      }, 260);
      return () => window.clearTimeout(t);
    }
  }, [open]);

  const reset = () => {
    setErrors({});
    setServices([]);
    setStatus("idle");
    setSendError("");
  };

  const close = () => {
    onClose();
    // let the closing frame paint before clearing a "sent" screen
    window.setTimeout(reset, 300);
  };

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const found = validate(data);
    setErrors(found);
    if (Object.keys(found).length) {
      const first = e.currentTarget.querySelector<HTMLElement>(`[name="${Object.keys(found)[0]}"]`);
      first?.focus();
      return;
    }
    setStatus("sending");
    setSendError("");
    setSentName(String(data.get("name")).trim().split(" ")[0]);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(data)),
      });
      const json = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (!res.ok || !json.ok) throw new Error(json.error || "Something went wrong.");
      setStatus("sent");
    } catch (err) {
      setSendError(err instanceof Error ? err.message : "Something went wrong.");
      setStatus("error");
    }
  };

  const id = (n: string) => `${uid}-${n}`;

  return (
    <dialog
      ref={ref}
      aria-labelledby={id("title")}
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
      className="modal m-auto max-h-[calc(100dvh-32px)] w-[calc(100%-32px)] max-w-[1040px] overflow-y-auto rounded-[20px] bg-transparent p-0 text-black backdrop:bg-black/60 backdrop:backdrop-blur-sm"
    >
      <div className="grid grid-cols-1 overflow-hidden rounded-[20px] bg-white lg:grid-cols-[380px_1fr]">
        {/* brand panel */}
        <div className="relative hidden flex-col justify-between overflow-hidden p-10 text-white lg:flex">
          <div aria-hidden className="pointer-events-none absolute inset-0">
            <img alt="" src="/img/about-card-bg.webp" className="absolute inset-0 size-full object-cover" />
            <div className="absolute inset-0 bg-[linear-gradient(178deg,rgba(0,0,0,0.1)_40%,rgba(0,0,0,0.6)_110%)]" />
          </div>
          <div className="relative flex items-start justify-between">
            <span className="font-display text-[24px] uppercase">Valframe</span>
            <img alt="" src="/img/asterisk.svg" width={44} height={44} className="size-11 animate-[spin_10s_linear_infinite]" />
          </div>
          <div className="relative flex flex-col gap-5">
            <p className="font-display text-[64px] leading-[1] uppercase">
              Let’s build something amazing.
            </p>
            <p className="text-[16px] leading-[1.35] text-white/80">
              Tell us a little about your project and our team will get back to you soon.
            </p>
          </div>
        </div>

        {/* form / success */}
        <div className="relative p-6 md:p-10">
          <button
            type="button"
            onClick={close}
            aria-label="Close form"
            className="absolute top-5 right-5 flex size-10 cursor-pointer items-center justify-center rounded-full border border-black/15 outline-none transition-colors focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 hover:border-brand hover:bg-brand hover:text-white"
          >
            <span className="absolute h-px w-4 rotate-45 bg-current" />
            <span className="absolute h-px w-4 -rotate-45 bg-current" />
          </button>

          {status === "sent" ? (
            <div className="flex min-h-[520px] flex-col items-start justify-center gap-6" role="status">
              <span className="flex size-16 items-center justify-center rounded-full bg-brand">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden>
                  <path d="M5 12.5l4.5 4.5L19 7.5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <h2 id={id("title")} className="font-display text-[56px] leading-[1.05] uppercase md:text-[72px]">
                Thanks, {sentName}!
              </h2>
              <p className="max-w-[420px] text-[18px] leading-[1.35] text-black/60">
                Your message is in. We’ll review your project details and reach out by email shortly.
              </p>
              <ArrowButton onClick={close} className="text-black!">
                Back to site
              </ArrowButton>
            </div>
          ) : (
            <form noValidate onSubmit={onSubmit} className="flex flex-col gap-6">
              <div className="flex flex-col gap-2 pr-12">
                <p className="font-display text-[20px] text-brand uppercase">Get Started</p>
                <h2 id={id("title")} className="font-display text-[44px] leading-[1.05] uppercase md:text-[56px]">
                  Start your project
                </h2>
              </div>

              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                <Field label="Your name" htmlFor={id("name")} error={errors.name}>
                  <input
                    id={id("name")}
                    name="name"
                    autoFocus
                    autoComplete="name"
                    placeholder="Jane Doe"
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? `${id("name")}-error` : undefined}
                    className={`${inputBase} ${errors.name ? "border-brand" : "border-black/10"}`}
                  />
                </Field>
                <Field label="Email" htmlFor={id("email")} error={errors.email}>
                  <input
                    id={id("email")}
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="jane@company.com"
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? `${id("email")}-error` : undefined}
                    className={`${inputBase} ${errors.email ? "border-brand" : "border-black/10"}`}
                  />
                </Field>
                <Field label="Company" htmlFor={id("company")} optional>
                  <input
                    id={id("company")}
                    name="company"
                    autoComplete="organization"
                    placeholder="Company name"
                    className={`${inputBase} border-black/10`}
                  />
                </Field>
                <Field label="Budget" htmlFor={id("budget")} optional>
                  <select
                    id={id("budget")}
                    name="budget"
                    defaultValue=""
                    className={`${inputBase} cursor-pointer appearance-none border-black/10 bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2212%22 height=%228%22><path d=%22M1 1l5 5 5-5%22 stroke=%22black%22 fill=%22none%22 stroke-width=%221.5%22/></svg>')] bg-[length:12px] bg-[position:right_16px_center] bg-no-repeat`}
                  >
                    <option value="" disabled>
                      Select a range
                    </option>
                    {BUDGETS.map((b) => (
                      <option key={b}>{b}</option>
                    ))}
                  </select>
                </Field>
              </div>

              <fieldset className="flex flex-col gap-3">
                <legend className="mb-3 text-[14px] leading-[1.2] font-medium">
                  What do you need? <span className="font-normal text-black/60">(pick any)</span>
                </legend>
                <div className="flex flex-wrap gap-2.5">
                  {SERVICES.map((s) => {
                    const on = services.includes(s);
                    return (
                      <button
                        key={s}
                        type="button"
                        aria-pressed={on}
                        onClick={() => setServices((cur) => (on ? cur.filter((x) => x !== s) : [...cur, s]))}
                        className={`cursor-pointer rounded-[30px] border px-5 py-3 text-[15px] leading-none font-medium transition-colors duration-300 ${
                          on ? "border-brand bg-brand text-white" : "border-black/15 hover:border-brand"
                        }`}
                      >
                        {s}
                      </button>
                    );
                  })}
                </div>
                <input type="hidden" name="services" value={services.join(", ")} />
              </fieldset>

              <Field label="Tell us about your project" htmlFor={id("message")} error={errors.message}>
                <textarea
                  id={id("message")}
                  name="message"
                  rows={4}
                  placeholder="Goals, timeline, anything we should know…"
                  aria-invalid={!!errors.message}
                  aria-describedby={errors.message ? `${id("message")}-error` : undefined}
                  className={`${inputBase} resize-none ${errors.message ? "border-brand" : "border-black/10"}`}
                />
              </Field>

              {/* honeypot: hidden from people, bots fill it in */}
              <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />

              {status === "error" && (
                <p role="alert" className="rounded-[12px] border border-brand/30 bg-brand/5 px-4 py-3 text-[15px] leading-[1.3] text-brand">
                  {sendError} Your details are still here — just press send again.
                </p>
              )}

              <div className="flex flex-wrap items-center justify-between gap-4">
                <p className="text-[13px] text-black/60">We’ll only use your details to reply to you.</p>
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="group flex h-12 cursor-pointer items-center gap-4 rounded-[6px] bg-brand py-2 pr-2 pl-5 text-[16px] font-medium text-white transition-colors hover:bg-[#c91f1f] disabled:cursor-wait disabled:opacity-70"
                >
                  {status === "sending" ? "Sending…" : status === "error" ? "Try Again" : "Send Message"}
                  <span className="flex size-8 items-center justify-center rounded-[4px] bg-white/15 transition-transform group-hover:translate-x-0.5">
                    <img alt="" src="/img/arrow-right-white.svg" width={24} height={24} className="size-6" />
                  </span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </dialog>
  );
}

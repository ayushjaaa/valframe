/**
 * Contact form endpoint.
 *
 * Delivers enquiries by email through Resend (https://resend.com) when
 * RESEND_API_KEY and CONTACT_TO_EMAIL are set. Without them, development
 * builds log the enquiry to the server console, and production returns 503
 * so the form shows an honest error instead of a fake "sent".
 */

type Payload = {
  name?: string;
  email?: string;
  company?: string;
  budget?: string;
  services?: string;
  message?: string;
  website?: string; // honeypot — real people never fill this
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: Request) {
  const body = (await req.json().catch(() => null)) as Payload | null;
  if (!body) return Response.json({ ok: false, error: "Invalid request." }, { status: 400 });

  // Bots fill every field; pretend success so they don't retry.
  if (body.website) return Response.json({ ok: true });

  const name = body.name?.trim() ?? "";
  const email = body.email?.trim() ?? "";
  const message = body.message?.trim() ?? "";
  if (!name || !EMAIL_RE.test(email) || message.length < 10 || message.length > 5000) {
    return Response.json({ ok: false, error: "Please check the form and try again." }, { status: 400 });
  }

  const text = [
    `Name: ${name}`,
    `Email: ${email}`,
    `Company: ${body.company?.trim() || "—"}`,
    `Budget: ${body.budget || "—"}`,
    `Services: ${body.services || "—"}`,
    "",
    message,
  ].join("\n");

  const key = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;

  if (!key || !to) {
    if (process.env.NODE_ENV !== "production") {
      console.info("[contact] Email not configured — enquiry NOT delivered:\n" + text);
      return Response.json({ ok: true, delivered: false });
    }
    return Response.json(
      { ok: false, error: "Our contact form isn’t set up yet. Please try again later." },
      { status: 503 },
    );
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM_EMAIL ?? "Valframe Website <onboarding@resend.dev>",
      to: [to],
      reply_to: email,
      subject: `New project enquiry from ${name}`,
      text,
    }),
  });

  if (!res.ok) {
    console.error("[contact] Resend error", res.status, await res.text().catch(() => ""));
    return Response.json(
      { ok: false, error: "We couldn’t send your message. Please try again in a moment." },
      { status: 502 },
    );
  }

  return Response.json({ ok: true, delivered: true });
}

import { buildEnquiryEmail } from "@/lib/contactEmail";
import { AUDIENCES, validateContact, type ContactValues } from "@/lib/contact";

const MAX_BODY_BYTES = 10_000;
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;

/** Per-instance memory. Stops casual spam; for a hard limit put Upstash or Vercel Firewall in front. */
const hits = new Map<string, number[]>();

function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_PER_WINDOW) {
    hits.set(ip, recent);
    return true;
  }
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) for (const [k, v] of hits) if (v.every((t) => now - t >= WINDOW_MS)) hits.delete(k);
  return false;
}

const json = (body: object, status = 200) =>
  Response.json(body, { status, headers: { "Cache-Control": "no-store" } });

/** Only the site itself may post here. Blocks other websites from using this endpoint. */
function sameOrigin(req: Request) {
  const origin = req.headers.get("origin");
  if (!origin) return false;
  const host = req.headers.get("x-forwarded-host") ?? req.headers.get("host");
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

export async function POST(req: Request) {
  if (!sameOrigin(req)) return json({ error: "Forbidden." }, 403);
  if (!req.headers.get("content-type")?.includes("application/json")) return json({ error: "Bad request." }, 415);

  const raw = await req.text();
  if (raw.length > MAX_BODY_BYTES) return json({ error: "Message is too large." }, 413);

  let body: Record<string, unknown>;
  try {
    body = JSON.parse(raw);
  } catch {
    return json({ error: "Bad request." }, 400);
  }

  // Hidden field a real visitor never fills. Bots do. Pretend it worked so they don't retry.
  if (typeof body.website === "string" && body.website.trim() !== "") return json({ ok: true });

  const ip = (req.headers.get("x-forwarded-for") ?? "unknown").split(",")[0].trim();
  if (limited(ip)) return json({ error: "Too many messages. Please try again in a few minutes." }, 429);

  // Take only the known fields, as plain strings.
  const str = (k: string) => (typeof body[k] === "string" ? (body[k] as string).trim() : "");
  const values: ContactValues = {
    name: str("name"),
    phone: str("phone"),
    email: str("email"),
    audience: str("audience"),
    message: str("message"),
  };
  const errors = validateContact(values);
  if (Object.keys(errors).length > 0 || !(AUDIENCES as readonly string[]).includes(values.audience)) {
    return json({ error: "Please check the form and try again.", fields: errors }, 400);
  }

  const apiKey = process.env.BREVO_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (!apiKey || !to || !from) {
    console.error("Contact form: BREVO_API_KEY, CONTACT_TO_EMAIL or CONTACT_FROM_EMAIL is not set.");
    return json({ error: "We couldn't send your message right now. Please try again later." }, 500);
  }

  const mail = buildEnquiryEmail(values, new Date());
  try {
    const res = await fetch("https://api.brevo.com/v3/smtp/email", {
      method: "POST",
      headers: { "api-key": apiKey, "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        // The address must be our verified sender (mail from anyone else's address is rejected as spoofed);
        // only the display name shows the customer, and Reply-To below sends answers to them.
        sender: { name: `${values.name.replace(/[^\p{L}\p{N} .'-]/gu, "")} (website)`, email: from },
        to: to.split(",").map((email) => ({ email: email.trim() })),
        replyTo: { email: values.email, name: values.name },
        subject: mail.subject,
        htmlContent: mail.html,
        textContent: mail.text,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) {
      console.error("Contact form: Brevo rejected the mail", res.status, await res.text());
      return json({ error: "We couldn't send your message right now. Please try again later." }, 502);
    }
  } catch (err) {
    console.error("Contact form: could not reach Brevo", err);
    return json({ error: "We couldn't send your message right now. Please try again later." }, 502);
  }

  return json({ ok: true });
}

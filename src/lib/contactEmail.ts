import "server-only";
import type { ContactValues } from "./contact";

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");

/** Builds the enquiry mail the Asset Core team receives. Every customer value is escaped. */
export function buildEnquiryEmail(v: ContactValues, receivedAt: Date) {
  const when = receivedAt.toLocaleString("en-IN", { timeZone: "Asia/Kolkata", dateStyle: "medium", timeStyle: "short" });
  const tel = v.phone.replace(/[^\d+]/g, "");
  const row = (label: string, value: string) => `
    <tr>
      <td style="padding:10px 16px 10px 0;color:#6b6a67;font-size:13px;vertical-align:top;white-space:nowrap">${label}</td>
      <td style="padding:10px 0;color:#1e1e1e;font-size:15px;font-weight:600">${value}</td>
    </tr>`;

  const html = `<!doctype html>
<html><body style="margin:0;background:#f7f1ed;font-family:Arial,Helvetica,sans-serif">
  <div style="max-width:580px;margin:0 auto;padding:24px 16px">
    <div style="background:#012f22;border-radius:16px 16px 0 0;padding:24px 28px">
      <p style="margin:0;color:#53b154;font-size:12px;letter-spacing:2px;text-transform:uppercase">New enquiry</p>
      <h1 style="margin:6px 0 0;color:#f7f1ed;font-size:22px">${esc(v.name)} wants to talk</h1>
    </div>
    <div style="background:#ffffff;border-radius:0 0 16px 16px;padding:24px 28px">
      <table role="presentation" style="width:100%;border-collapse:collapse">
        ${row("Name", esc(v.name))}
        ${row("Phone", `<a href="tel:${esc(tel)}" style="color:#3f8f58">${esc(v.phone)}</a>`)}
        ${row("Email", `<a href="mailto:${esc(v.email)}" style="color:#3f8f58">${esc(v.email)}</a>`)}
        ${row("Is a", esc(v.audience))}
      </table>
      <p style="margin:20px 0 6px;color:#6b6a67;font-size:13px">Message</p>
      <div style="background:#f7f1ed;border-radius:12px;padding:16px;color:#1e1e1e;font-size:15px;line-height:1.6;white-space:pre-wrap">${esc(v.message)}</div>
      <table role="presentation" style="margin:22px 0 0;border-collapse:collapse"><tr>
        <td style="padding-right:10px"><a href="mailto:${esc(v.email)}?subject=${encodeURIComponent("Re: your enquiry to Asset Core")}" style="display:inline-block;background:#53b154;color:#1e1e1e;text-decoration:none;font-weight:700;font-size:14px;padding:12px 22px;border-radius:999px">Reply to ${esc(v.name.split(" ")[0])}</a></td>
        <td><a href="tel:${esc(tel)}" style="display:inline-block;border:1px solid #1e1e1e;color:#1e1e1e;text-decoration:none;font-weight:700;font-size:14px;padding:11px 22px;border-radius:999px">Call ${esc(v.name.split(" ")[0])}</a></td>
      </tr></table>
      <p style="margin:24px 0 0;color:#6b6a67;font-size:12px">Received ${esc(when)} (IST) via the website contact form. Use the buttons above, or reply to this mail, to answer ${esc(v.name)}.</p>
    </div>
  </div>
</body></html>`;

  const text = [
    `New enquiry from ${v.name}`,
    `Phone: ${v.phone}`,
    `Email: ${v.email}`,
    `Is a: ${v.audience}`,
    "",
    v.message,
    "",
    `Received ${when} (IST)`,
  ].join("\n");

  return { subject: `New enquiry: ${v.name} (${v.audience})`, html, text };
}

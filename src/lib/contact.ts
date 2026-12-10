/** Shared by the contact form (browser) and the /api/contact route (server), so both check the same rules. */

export const AUDIENCES = [
  "Housing society",
  "Developer",
  "Commercial or corporate",
  "Other",
] as const;

export type ContactValues = {
  name: string;
  phone: string;
  email: string;
  audience: string;
  message: string;
};
export type ContactErrors = Partial<Record<keyof ContactValues, string>>;

export const LIMITS = { name: 100, email: 254, message: 2000 } as const;

export const emptyContact: ContactValues = { name: "", phone: "", email: "", audience: "", message: "" };

/** Every field is required, so the team can always answer by phone or by email. */
export function validateContact(v: ContactValues): ContactErrors {
  const e: ContactErrors = {};
  const name = v.name.trim();
  if (!name) e.name = "Please enter your name.";
  else if (name.length < 2) e.name = "Please enter your full name.";
  else if (name.length > LIMITS.name) e.name = "That name is too long.";

  const digits = v.phone.replace(/\D/g, "");
  if (!v.phone.trim()) e.phone = "Please enter your phone number.";
  else if (digits.length < 10 || digits.length > 13 || !/^[+\d\s()-]+$/.test(v.phone.trim()))
    e.phone = "Enter a valid phone number.";

  const email = v.email.trim();
  if (!email) e.email = "Please enter your email address.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > LIMITS.email)
    e.email = "Enter a valid email address.";

  if (!(AUDIENCES as readonly string[]).includes(v.audience)) e.audience = "Please choose one.";

  const message = v.message.trim();
  if (!message) e.message = "Please tell us what you need help with.";
  else if (message.length < 10) e.message = "Please add a few more details.";
  else if (message.length > LIMITS.message) e.message = `Please keep this under ${LIMITS.message} characters.`;

  return e;
}

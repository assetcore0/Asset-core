"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { CheckCircle } from "@phosphor-icons/react";
import { Button } from "@/components/ui/Button";
import { AudienceChoice } from "./AudienceChoice";
import { Field, inputClass } from "./Field";
import {
  emptyContact,
  LIMITS,
  validateContact,
  type ContactErrors,
  type ContactValues,
} from "@/lib/contact";

type Values = ContactValues;
type Errors = ContactErrors;
const empty = emptyContact;

export function ContactForm() {
  const [values, setValues] = useState<Values>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [failure, setFailure] = useState("");

  const set = (k: keyof Values) => (value: string) =>
    setValues((v) => ({ ...v, [k]: value }));

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (sending) return;
    const found = validateContact(values);
    setErrors(found);
    setFailure("");
    if (Object.keys(found).length > 0) return;

    setSending(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        // "website" is a hidden trap field for bots; a real visitor leaves it empty.
        body: JSON.stringify({ ...values, website: new FormData(e.currentTarget).get("website") ?? "" }),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string; fields?: Errors };
      if (!res.ok) {
        if (data.fields) setErrors(data.fields);
        setFailure(data.error ?? "Something went wrong. Please try again.");
        return;
      }
      setSent(true);
    } catch {
      setFailure("We couldn't reach the server. Check your connection and try again.");
    } finally {
      setSending(false);
    }
  };

  if (sent) {
    return (
      <motion.div
        role="status"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="rounded-3xl bg-brand-tint p-8 md:p-12"
      >
        <motion.span
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 260, damping: 14, delay: 0.15 }}
          className="inline-block"
        >
          <CheckCircle size={56} weight="fill" className="text-brand-text" aria-hidden />
        </motion.span>
        <h2 className="mt-5 font-display text-3xl font-semibold tracking-tight md:text-4xl">
          Thank you, {values.name.split(" ")[0]}.
        </h2>
        <p className="mt-3 max-w-[46ch] leading-relaxed text-ink-soft">
          We have your details and will get back to you about your property.
        </p>
        <div className="mt-7">
          <Button
            variant="outline"
            onClick={() => {
              setValues(empty);
              setSent(false);
            }}
          >
            Send another message
          </Button>
        </div>
      </motion.div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="relative grid gap-6 rounded-3xl border border-ink/10 bg-cream-deep/70 p-6 md:p-10"
    >
      <div>
        <h2 className="font-display text-2xl font-semibold tracking-tight md:text-3xl">
          Tell us about your property
        </h2>
        <p className="mt-1.5 text-ink-soft">It only takes a minute.</p>
      </div>

      <Field id="name" label="Full name" error={errors.name}>
        <input
          id="name"
          name="name"
          type="text"
          autoComplete="name"
          required
          maxLength={LIMITS.name}
          value={values.name}
          onChange={(e) => set("name")(e.target.value)}
          aria-invalid={!!errors.name}
          aria-describedby={errors.name ? "name-error" : undefined}
          className={inputClass}
        />
      </Field>

      <div className="grid gap-6 sm:grid-cols-2">
        <Field id="phone" label="Phone" error={errors.phone}>
          <input
            id="phone"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            required
            maxLength={20}
            value={values.phone}
            onChange={(e) => set("phone")(e.target.value)}
            aria-invalid={!!errors.phone}
            aria-describedby={errors.phone ? "phone-error" : undefined}
            className={inputClass}
          />
        </Field>
        <Field id="email" label="Email" error={errors.email}>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={LIMITS.email}
            value={values.email}
            onChange={(e) => set("email")(e.target.value)}
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "email-error" : undefined}
            className={inputClass}
          />
        </Field>
      </div>

      <AudienceChoice value={values.audience} error={errors.audience} onChange={set("audience")} />

      <Field
        id="message"
        label="What do you need help with?"
        helper="Type of property, location and what you need help with."
        error={errors.message}
      >
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          maxLength={LIMITS.message}
          aria-invalid={!!errors.message}
          value={values.message}
          onChange={(e) => set("message")(e.target.value)}
          aria-describedby={errors.message ? "message-error" : "message-help"}
          className={`${inputClass} resize-none`}
        />
      </Field>

      {/* Bot trap: hidden from people and screen readers, off the tab order. */}
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Leave this empty
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="grid gap-3">
        {failure && (
          <p role="alert" className="text-sm font-medium text-red-700">
            {failure}
          </p>
        )}
        <div>
          <Button type="submit" size="lg" arrow={!sending} disabled={sending} className="w-full sm:w-auto">
            {sending ? "Sending…" : "Send message"}
          </Button>
        </div>
      </div>
    </form>
  );
}

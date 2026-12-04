"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { CheckCircle } from "@phosphor-icons/react";
import { Button } from "@/components/ui/Button";
import { AudienceChoice } from "./AudienceChoice";
import { Field, inputClass } from "./Field";

type Values = {
  name: string;
  phone: string;
  email: string;
  audience: string;
  message: string;
};
type Errors = Partial<Record<keyof Values, string>>;

const empty: Values = { name: "", phone: "", email: "", audience: "", message: "" };

function validate(v: Values): Errors {
  const e: Errors = {};
  if (!v.name.trim()) e.name = "Please enter your name.";
  const digits = v.phone.replace(/\D/g, "");
  if (!v.phone.trim() && !v.email.trim()) {
    e.phone = "Add a phone number or an email so we can reach you.";
  } else {
    if (v.phone.trim() && digits.length < 10) e.phone = "Enter a valid phone number.";
    if (v.email.trim() && !/^\S+@\S+\.\S+$/.test(v.email)) e.email = "Enter a valid email address.";
  }
  if (!v.audience) e.audience = "Please choose one.";
  return e;
}

export function ContactForm() {
  const [values, setValues] = useState<Values>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  const set = (k: keyof Values) => (value: string) =>
    setValues((v) => ({ ...v, [k]: value }));

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length > 0) return;
    // TODO: send `values` to a backend or email service. Frontend-only for now.
    setSent(true);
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
          <CheckCircle size={56} weight="fill" className="text-brand-mid" aria-hidden />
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
      className="grid gap-6 rounded-3xl border border-ink/10 bg-cream-deep/70 p-6 md:p-10"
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
      >
        <textarea
          id="message"
          name="message"
          rows={5}
          value={values.message}
          onChange={(e) => set("message")(e.target.value)}
          aria-describedby="message-help"
          className={`${inputClass} resize-none`}
        />
      </Field>

      <div>
        <Button type="submit" size="lg" arrow className="w-full sm:w-auto">
          Send message
        </Button>
      </div>
    </form>
  );
}

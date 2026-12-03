"use client";

import { useState } from "react";
import { CheckCircle } from "@phosphor-icons/react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";

const audiences = [
  "Housing society",
  "Developer",
  "Commercial or corporate",
  "Other",
];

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

const inputClass =
  "w-full rounded-xl border border-ink/30 bg-white px-4 py-3 text-base text-ink placeholder:text-ink/50 focus-visible:border-brand-mid focus-visible:outline-2 focus-visible:outline-brand-mid aria-[invalid=true]:border-red-700";

function Field({
  id,
  label,
  helper,
  error,
  children,
}: {
  id: string;
  label: string;
  helper?: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-sm font-semibold">
        {label}
      </label>
      {children}
      {helper && !error && (
        <p id={`${id}-help`} className="text-sm text-ink-soft">
          {helper}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} role="alert" className="text-sm font-medium text-red-700">
          {error}
        </p>
      )}
    </div>
  );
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
      <div role="status" className="rounded-3xl bg-brand-tint p-8 md:p-12">
        <CheckCircle size={44} weight="fill" className="text-brand-mid" aria-hidden />
        <h2 className="mt-5 font-display text-3xl font-semibold tracking-tight">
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
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="grid gap-6 rounded-3xl bg-cream-deep p-6 md:p-10"
    >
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

      <fieldset className="flex flex-col gap-3">
        <legend className="text-sm font-semibold">I am a</legend>
        <div className="flex flex-wrap gap-2.5">
          {audiences.map((a) => (
            <label key={a} className="cursor-pointer">
              <input
                type="radio"
                name="audience"
                value={a}
                checked={values.audience === a}
                onChange={() => set("audience")(a)}
                className="peer sr-only"
              />
              <span
                className={cn(
                  "inline-block rounded-full border border-ink/30 bg-white px-5 py-2.5 text-sm font-semibold transition",
                  "peer-checked:border-brand-deep peer-checked:bg-brand-deep peer-checked:text-cream",
                  "peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-brand-mid",
                )}
              >
                {a}
              </span>
            </label>
          ))}
        </div>
        {errors.audience && (
          <p role="alert" className="text-sm font-medium text-red-700">
            {errors.audience}
          </p>
        )}
      </fieldset>

      <Field
        id="message"
        label="Tell us about your property"
        helper="Type of property, location and what you need help with."
      >
        <textarea
          id="message"
          name="message"
          rows={5}
          value={values.message}
          onChange={(e) => set("message")(e.target.value)}
          aria-describedby="message-help"
          className={inputClass}
        />
      </Field>

      <div>
        <Button type="submit" size="lg" arrow>
          Send message
        </Button>
      </div>
    </form>
  );
}

/** Label, control, helper text and error message for one form field. */
export function Field({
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

export const inputClass =
  "w-full rounded-2xl border border-ink/20 bg-white px-4 py-3.5 text-base text-ink transition placeholder:text-ink/60 hover:border-ink/40 focus-visible:border-brand-mid focus-visible:outline-2 focus-visible:outline-brand-mid aria-[invalid=true]:border-red-700";

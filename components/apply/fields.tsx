"use client";

import { useId, type InputHTMLAttributes, type ReactNode } from "react";
import { Plus, Trash2 } from "lucide-react";
import { MONTHS, STATES, YEARS } from "@/lib/application";

export const inputCls =
  "w-full rounded-md border border-line bg-white px-3.5 py-2.5 text-fg placeholder:text-fg/35 outline-none transition focus:border-brand focus:ring-4 focus:ring-brand/10";

function Label({ text, required, htmlFor }: { text: string; required?: boolean; htmlFor?: string }) {
  return (
    <label htmlFor={htmlFor} className="mb-1.5 block text-sm font-semibold text-fg/80">
      {text}
      {required && <span className="ml-0.5 text-red-600">*</span>}
    </label>
  );
}

const span = (wide?: boolean | "full") => (wide === "full" ? "sm:col-span-2 lg:col-span-3" : wide ? "sm:col-span-2" : "");

type Base = { label: string; required?: boolean; wide?: boolean | "full"; hint?: string };

export function Text({
  label,
  required,
  wide,
  hint,
  value,
  onChange,
  ...rest
}: Base & { value?: string; onChange: (v: string) => void } & Omit<InputHTMLAttributes<HTMLInputElement>, "onChange" | "value">) {
  const id = useId();
  return (
    <div className={span(wide)}>
      <Label text={label} required={required} htmlFor={id} />
      <input id={id} required={required} value={value ?? ""} onChange={(e) => onChange(e.target.value)} className={inputCls} {...rest} />
      {hint && <p className="mt-1 text-xs text-muted">{hint}</p>}
    </div>
  );
}

export function Area({ label, required, wide = "full", hint, value, onChange, rows = 3 }: Base & { value?: string; onChange: (v: string) => void; rows?: number }) {
  const id = useId();
  return (
    <div className={span(wide)}>
      <Label text={label} required={required} htmlFor={id} />
      {hint && <p className="mb-1.5 text-xs text-muted">{hint}</p>}
      <textarea id={id} required={required} rows={rows} value={value ?? ""} onChange={(e) => onChange(e.target.value)} className={inputCls} />
    </div>
  );
}

export function Select({
  label,
  required,
  wide,
  value,
  onChange,
  options,
  placeholder = "Please choose",
}: Base & { value?: string; onChange: (v: string) => void; options: (string | [string, string])[]; placeholder?: string }) {
  const id = useId();
  return (
    <div className={span(wide)}>
      <Label text={label} required={required} htmlFor={id} />
      <select id={id} required={required} value={value ?? ""} onChange={(e) => onChange(e.target.value)} className={inputCls}>
        <option value="">{placeholder}</option>
        {options.map((o) => {
          const [v, t] = Array.isArray(o) ? o : [o, o];
          return (
            <option key={v} value={v}>
              {t}
            </option>
          );
        })}
      </select>
    </div>
  );
}

export function StateSelect(props: Base & { value?: string; onChange: (v: string) => void }) {
  return <Select {...props} options={STATES} />;
}

/** Yes/No radio pair (native radios so `required` validation works). */
export function YesNo({ label, required, wide = "full", value, onChange }: Base & { value?: string; onChange: (v: string) => void }) {
  const name = useId();
  return (
    <fieldset className={span(wide)}>
      <legend className="mb-2 text-sm font-semibold text-fg/80">
        {label}
        {required && <span className="ml-0.5 text-red-600">*</span>}
      </legend>
      <div className="flex gap-3">
        {["Yes", "No"].map((opt) => (
          <label
            key={opt}
            className={`flex cursor-pointer items-center gap-2 rounded-md border px-5 py-2.5 text-sm font-semibold transition ${
              value === opt ? "border-brand bg-mint text-brand-darker" : "border-line bg-white hover:border-brand/40"
            }`}
          >
            <input
              type="radio"
              name={name}
              value={opt}
              required={required}
              checked={value === opt}
              onChange={() => onChange(opt)}
              className="size-4 accent-[#037f46]"
            />
            {opt}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

/** Month + year pickers, stored as "Mar 2024". */
export function MonthYear({ label, required, wide, value, onChange }: Base & { value?: string; onChange: (v: string) => void }) {
  const [m, y] = (value ?? "").split(" ");
  const set = (mm?: string, yy?: string) => onChange(`${mm ?? ""} ${yy ?? ""}`.trim());
  return (
    <div className={span(wide)}>
      <Label text={label} required={required} />
      <div className="grid grid-cols-2 gap-2">
        <select aria-label={`${label} month`} required={required} value={m ?? ""} onChange={(e) => set(e.target.value, y)} className={inputCls}>
          <option value="">Month</option>
          {MONTHS.map((x) => (
            <option key={x}>{x}</option>
          ))}
        </select>
        <select aria-label={`${label} year`} required={required} value={y ?? ""} onChange={(e) => set(m, e.target.value)} className={inputCls}>
          <option value="">Year</option>
          {YEARS.map((x) => (
            <option key={x}>{x}</option>
          ))}
        </select>
      </div>
    </div>
  );
}

export function Checks({
  label,
  wide = "full",
  options,
  value = [],
  onChange,
}: Base & { options: string[]; value?: string[]; onChange: (v: string[]) => void }) {
  return (
    <fieldset className={span(wide)}>
      <legend className="mb-2 text-sm font-semibold text-fg/80">{label}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => {
          const on = value.includes(o);
          return (
            <label
              key={o}
              className={`flex cursor-pointer items-center gap-2 rounded-md border px-3.5 py-2 text-sm transition ${
                on ? "border-brand bg-mint" : "border-line bg-white hover:border-brand/40"
              }`}
            >
              <input
                type="checkbox"
                checked={on}
                onChange={() => onChange(on ? value.filter((x) => x !== o) : [...value, o])}
                className="size-4 accent-[#037f46]"
              />
              {o}
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}

export function Consent({ checked, onChange, required, children }: { checked?: boolean; onChange: (v: boolean) => void; required?: boolean; children: ReactNode }) {
  return (
    <label className="flex items-start gap-3 text-sm leading-relaxed text-fg/75 sm:col-span-2 lg:col-span-3">
      <input type="checkbox" required={required} checked={!!checked} onChange={(e) => onChange(e.target.checked)} className="mt-0.5 size-4 shrink-0 accent-[#037f46]" />
      <span>
        {required && <span className="mr-0.5 text-red-600">*</span>}
        {children}
      </span>
    </label>
  );
}

export function Grid({ children }: { children: ReactNode }) {
  return <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{children}</div>;
}

export function SubHead({ children }: { children: ReactNode }) {
  return <h3 className="mt-2 border-b border-line pb-2 font-display text-lg font-bold sm:col-span-2 lg:col-span-3">{children}</h3>;
}

/** List of repeatable items (licenses, history, violations, accidents). */
export function Repeater<T>({
  items,
  onChange,
  make,
  title,
  addLabel,
  render,
  min = 1,
}: {
  items: T[];
  onChange: (items: T[]) => void;
  make: () => T;
  title: (item: T, i: number) => string;
  addLabel: string;
  render: (item: T, update: (patch: Partial<T>) => void, i: number) => ReactNode;
  min?: number;
}) {
  return (
    <div className="space-y-5">
      {items.map((it, i) => (
        <div key={i} className="rounded-lg border border-line bg-soft/60 p-5">
          <div className="mb-4 flex items-center justify-between gap-4">
            <h4 className="font-display font-bold">{title(it, i)}</h4>
            {items.length > min && (
              <button
                type="button"
                onClick={() => onChange(items.filter((_, j) => j !== i))}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-red-600 hover:text-red-700"
              >
                <Trash2 className="size-4" /> Remove
              </button>
            )}
          </div>
          {render(it, (patch) => onChange(items.map((x, j) => (j === i ? { ...x, ...patch } : x))), i)}
        </div>
      ))}
      <button
        type="button"
        onClick={() => onChange([...items, make()])}
        className="inline-flex items-center gap-2 rounded-md border border-dashed border-brand/50 px-4 py-2.5 text-sm font-semibold text-brand-dark hover:bg-mint"
      >
        <Plus className="size-4" /> {addLabel}
      </button>
    </div>
  );
}

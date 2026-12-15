"use client";

import Link from "next/link";
import { useId, useRef, useState } from "react";
import type { Dictionary } from "@/lib/dictionaries/types";
import type { HardwareKitSlug } from "@/lib/i18n-config";

type FormCopy = Dictionary["hardware"]["form"];
type FieldErrors = Record<string, string>;

type Field = {
  name: string;
  label: string;
  type?: "text" | "email" | "tel" | "number" | "textarea" | "select";
  options?: { value: string; label: string }[];
  placeholder?: string;
  required?: boolean;
  full?: boolean;
  min?: number;
  autoComplete?: string;
  defaultValue?: string;
};

export type HardwareRequestFormProps = {
  variant: "quote" | "compatibility";
  endpoint: string;
  privacyHref: string;
  consentLabel: string;
  form: FormCopy;
  kitOptions: { value: HardwareKitSlug; label: string }[];
  initialKit?: HardwareKitSlug | "";
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Equipment quote or compatibility request, checked in the browser and again by the API. */
export function HardwareRequestForm({ variant, endpoint, privacyHref, consentLabel, form, kitOptions, initialKit = "" }: HardwareRequestFormProps) {
  const formId = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [errors, setErrors] = useState<FieldErrors>({});

  const plain = (xs: string[]) => xs.map((x) => ({ value: x, label: x }));
  const sections: { legend: string; fields: Field[] }[] = [
    {
      legend: form.sections.contact,
      fields: [
        { name: "fullName", label: form.fullName, required: true, autoComplete: "name" },
        { name: "companyName", label: form.companyName, required: true, autoComplete: "organization" },
        { name: "email", label: form.email, type: "email", required: true, autoComplete: "email" },
        { name: "phone", label: form.phone, type: "tel", required: true, autoComplete: "tel" },
        { name: "country", label: form.country, required: true, autoComplete: "country-name" },
        { name: "city", label: form.city, required: true, autoComplete: "address-level2" },
      ],
    },
    {
      legend: form.sections.operation,
      fields: [
        { name: "businessType", label: form.businessType, type: "select", options: plain(form.businessTypes), required: true },
        { name: "productInterest", label: form.productInterest, type: "select", options: plain(form.products), required: true },
        ...(variant === "quote"
          ? ([
              { name: "locations", label: form.locations, type: "number", min: 1, required: true },
              { name: "counters", label: form.counters, type: "number", min: 0, required: true },
            ] as Field[])
          : ([{ name: "equipmentSummary", label: form.equipmentSummary, type: "textarea", placeholder: form.equipmentPlaceholder, required: true, full: true }] as Field[])),
      ],
    },
    ...(variant === "quote"
      ? [
          {
            legend: form.sections.deployment,
            fields: [
              { name: "kit", label: form.kit, type: "select", options: kitOptions, placeholder: form.kitPlaceholder, required: true, defaultValue: initialKit, full: true },
              { name: "existingHardware", label: form.existingHardware, type: "select", options: form.existingOptions, required: true },
              { name: "installation", label: form.installation, type: "select", options: form.installationOptions, required: true },
            ] as Field[],
          },
        ]
      : []),
  ];

  function validate(data: Record<string, string>): FieldErrors {
    const next: FieldErrors = {};
    for (const s of sections) for (const f of s.fields) if (f.required && !data[f.name]?.trim()) next[f.name] = "required";
    if (!data.consent?.trim()) next.consent = "required";
    if (data.email && !EMAIL_RE.test(data.email.trim())) next.email = "email";
    return next;
  }

  function focusFirst(next: FieldErrors) {
    const first = Object.keys(next)[0];
    if (first) formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const el = e.currentTarget;
    const data: Record<string, string> = {};
    new FormData(el).forEach((v, k) => {
      data[k] = typeof v === "string" ? v : "";
    });
    if (data.website) {
      setStatus("sent");
      return;
    }
    const next = validate(data);
    setErrors(next);
    if (Object.keys(next).length) {
      focusFirst(next);
      setStatus("error");
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch(endpoint, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      const json = (await res.json().catch(() => ({}))) as { ok?: boolean; errors?: FieldErrors };
      if (!res.ok || !json.ok) {
        if (json.errors) {
          setErrors(json.errors);
          focusFirst(json.errors);
        }
        setStatus("error");
        return;
      }
      setStatus("sent");
      el.reset();
      setErrors({});
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div role="status" aria-live="polite" className="card p-6 sm:p-8">
        <h2 className="t-h3">{form.sentTitle}</h2>
        <p className="mt-2 text-ink-2">{form.sentBody}</p>
      </div>
    );
  }

  const message = (name: string) => {
    const code = errors[name];
    if (!code) return "";
    return code === "email" ? form.errors.email : code === "invalid" ? form.errors.invalid : form.errors.required;
  };

  function control(f: Field) {
    const errId = `${formId}-${f.name}-error`;
    const common = {
      name: f.name,
      required: f.required,
      "aria-invalid": errors[f.name] ? true : undefined,
      "aria-describedby": errors[f.name] ? errId : undefined,
      className: "field",
    };
    if (f.type === "textarea") return <textarea {...common} rows={4} placeholder={f.placeholder} />;
    if (f.type === "select")
      return (
        <select {...common} defaultValue={f.defaultValue ?? ""}>
          <option value="" disabled>{f.placeholder ?? "—"}</option>
          {f.options?.map((o) => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>
      );
    return (
      <input
        {...common}
        type={f.type ?? "text"}
        min={f.min}
        autoComplete={f.autoComplete}
        inputMode={f.type === "number" ? "numeric" : f.type === "tel" ? "tel" : undefined}
      />
    );
  }

  return (
    <form key={`${variant}-${initialKit}`} ref={formRef} onSubmit={onSubmit} noValidate aria-busy={status === "sending"} className="card relative grid gap-8 p-5 sm:p-8">
      <div aria-hidden className="absolute -start-[9999px] h-px w-px overflow-hidden">
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      {sections.map((s) => (
        <fieldset key={s.legend} className="grid gap-5 sm:grid-cols-2">
          <legend className="t-eyebrow mb-4 sm:col-span-2">{s.legend}</legend>
          {s.fields.map((f) => (
            <label key={f.name} className={`grid content-start gap-1.5 ${f.full ? "sm:col-span-2" : ""}`}>
              <span className="text-sm font-medium text-ink">
                {f.label}
                {f.required ? <span aria-hidden className="text-ink-3"> *</span> : null}
              </span>
              {control(f)}
              {errors[f.name] ? (
                <span id={`${formId}-${f.name}-error`} className="text-sm text-error">{message(f.name)}</span>
              ) : null}
            </label>
          ))}
        </fieldset>
      ))}
      <label className="grid gap-1.5">
        <span className="text-sm font-medium text-ink">{form.notes}</span>
        <textarea name="notes" rows={4} placeholder={form.notesPlaceholder} className="field" />
      </label>
      <div className="grid gap-1.5">
        <label className="flex min-h-11 items-start gap-3">
          <input
            type="checkbox"
            name="consent"
            value="1"
            required
            aria-invalid={errors.consent ? true : undefined}
            aria-describedby={errors.consent ? `${formId}-consent-error` : undefined}
            className="mt-1 size-5 shrink-0 accent-[var(--accent)]"
          />
          <span className="text-sm text-ink-2">
            {consentLabel} <Link href={privacyHref} className="text-ink underline underline-offset-4">{form.privacyLink}</Link>.
          </span>
        </label>
        {errors.consent ? <span id={`${formId}-consent-error`} className="text-sm text-error">{message("consent")}</span> : null}
      </div>
      <div className="grid gap-3">
        <button type="submit" disabled={status === "sending"} className="btn btn-primary btn-lg w-full disabled:opacity-60 sm:w-auto sm:justify-self-start">
          {status === "sending" ? form.sending : variant === "quote" ? form.submitQuote : form.submitCompatibility}
        </button>
        <p className="text-xs text-ink-3">
          {form.privacyNote} <Link href={privacyHref} className="underline underline-offset-4">{form.privacyLink}</Link>.
        </p>
        {status === "error" && Object.keys(errors).length === 0 ? (
          <p role="alert" className="text-sm text-error">{form.errors.required}</p>
        ) : null}
      </div>
    </form>
  );
}

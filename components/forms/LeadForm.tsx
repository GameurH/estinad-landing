"use client";

import Link from "next/link";
import { useState } from "react";

export type FieldDef = {
  name: string;
  label: string;
  type?: "text" | "email" | "tel" | "textarea" | "select" | "number";
  placeholder?: string;
  options?: string[];
  required?: boolean;
  full?: boolean;
  defaultValue?: string;
  autoComplete?: string;
};

export type LeadFormProps = {
  endpoint: string;
  fields: FieldDef[];
  hidden?: Record<string, string>;
  submit: string;
  sending: string;
  sentTitle: string;
  sentBody: string;
  privacyNote: string;
  privacyLink: string;
  privacyHref: string;
  consentLabel: string;
  errorRetry: string;
  referenceLabel: string;
  whatsappCta?: string;
  whatsappMessagePrefix?: string;
};

const autoCompletes: Record<string, string> = {
  name: "name",
  email: "email",
  phone: "tel",
  company: "organization",
  shop: "organization",
  wilaya: "address-level1",
  city: "address-level2",
};

const WHATSAPP_NUMBER = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "").replace(/\D/g, "");

/** Lead form that posts JSON to the site's own API and shows the returned reference. */
export function LeadForm(props: LeadFormProps) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [reference, setReference] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data: Record<string, string> = {};
    new FormData(form).forEach((v, k) => {
      data[k] = typeof v === "string" ? v : "";
    });
    if (!data.locale) data.locale = document.documentElement.lang;
    if (data.website) {
      setStatus("sent");
      return;
    }
    if (!data.consent) {
      setStatus("error");
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch(props.endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("request failed");
      const json = (await res.json().catch(() => ({}))) as { reference?: string };
      setReference(json.reference ?? null);
      setStatus("sent");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    const waHref =
      WHATSAPP_NUMBER && reference && props.whatsappCta
        ? `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
            `${props.whatsappMessagePrefix ?? "ESTINAD"} (${reference})`,
          )}`
        : null;

    return (
      <div role="status" className="card p-6 sm:p-8">
        <h2 className="t-h3">{props.sentTitle}</h2>
        <p className="mt-2 text-ink-2">{props.sentBody}</p>
        {reference ? (
          <p className="mt-5 text-sm text-ink-3">
            {props.referenceLabel}: <span className="num text-base text-ink">{reference}</span>
          </p>
        ) : null}
        {waHref && props.whatsappCta ? (
          <a
            href={waHref}
            target="_blank"
            rel="noreferrer"
            className="btn btn-primary mt-6"
          >
            {props.whatsappCta}
          </a>
        ) : null}
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="card relative grid gap-5 p-5 sm:grid-cols-2 sm:p-8">
      <div aria-hidden className="absolute -start-[9999px] h-px w-px overflow-hidden">
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      {props.hidden
        ? Object.entries(props.hidden).map(([k, v]) => <input key={k} type="hidden" name={k} value={v} />)
        : null}
      {props.fields.map((f) => {
        const span = f.full || f.type === "textarea" ? "sm:col-span-2" : "";
        const common = {
          name: f.name,
          required: f.required,
          placeholder: f.placeholder,
          defaultValue: f.defaultValue,
          className: "field",
        };
        return (
          <label key={f.name} className={`grid gap-1.5 ${span}`}>
            <span className="text-sm font-medium text-ink">
              {f.label}
              {f.required ? <span aria-hidden className="text-ink-3"> *</span> : null}
            </span>
            {f.type === "textarea" ? (
              <textarea {...common} rows={4} />
            ) : f.type === "select" ? (
              <select {...common} defaultValue={f.defaultValue ?? ""}>
                <option value="" disabled>
                  {f.placeholder ?? "—"}
                </option>
                {f.options?.map((o) => (
                  <option key={o} value={o}>{o}</option>
                ))}
              </select>
            ) : (
              <input
                {...common}
                type={f.type ?? "text"}
                autoComplete={f.autoComplete ?? autoCompletes[f.name]}
                inputMode={f.type === "tel" ? "tel" : f.type === "number" ? "numeric" : undefined}
              />
            )}
          </label>
        );
      })}
      <label className="flex min-h-11 items-start gap-3 sm:col-span-2">
        <input type="checkbox" name="consent" value="1" required className="mt-1 size-5 shrink-0 accent-[var(--accent)]" />
        <span className="text-sm text-ink-2">
          {props.consentLabel}{" "}
          <Link href={props.privacyHref} className="text-ink underline underline-offset-4">{props.privacyLink}</Link>.
        </span>
      </label>
      <div className="grid gap-3 sm:col-span-2">
        <button type="submit" disabled={status === "sending"} className="btn btn-primary btn-lg w-full disabled:opacity-60 sm:w-auto sm:justify-self-start">
          {status === "sending" ? props.sending : props.submit}
        </button>
        <p className="text-xs text-ink-3">{props.privacyNote}.</p>
        {status === "error" ? (
          <p role="alert" className="text-sm text-error">{props.errorRetry}</p>
        ) : null}
      </div>
    </form>
  );
}

/**
 * Server-side lead validation & Supabase persistence for demo, quote, contact,
 * and partner application forms.
 * Never logs PII or request bodies to stdout.
 */

import { randomBytes } from "node:crypto";
import { getSupabaseAdmin } from "@/lib/supabase/server";

export type LeadKind = "demo" | "quote" | "contact" | "partners";

export type LeadSubmitResult =
  | {
      ok: true;
      mode: "supabase" | "honeypot" | "local_unconfigured";
      reference: string;
    }
  | {
      ok: false;
      status: 400 | 500 | 503;
      errors: Record<string, string>;
    };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const ALLOWED_EXTRA_KEYS: Record<LeadKind, readonly string[]> = {
  demo: ["sector", "branches", "currentTools", "message"],
  quote: ["scope", "product", "branches", "message"],
  contact: ["reason", "message"],
  partners: ["partnerType", "territory", "segment", "message"],
};

function str(value: unknown, max = 500): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, max);
}

function generateLeadReference(kind: LeadKind): string {
  const prefix =
    kind === "demo"
      ? "DM"
      : kind === "quote"
        ? "QT"
        : kind === "contact"
          ? "CT"
          : "PT";
  const now = new Date();
  const y = now.getUTCFullYear();
  const m = String(now.getUTCMonth() + 1).padStart(2, "0");
  const d = String(now.getUTCDate()).padStart(2, "0");
  const rand = randomBytes(3).toString("hex").toUpperCase();
  return `${prefix}-${y}${m}${d}-${rand}`;
}

export async function submitWebsiteLead(
  kind: LeadKind,
  raw: Record<string, unknown>,
): Promise<LeadSubmitResult> {
  // Honeypot trap — acknowledge silently without persisting.
  if (str(raw.website, 200)) {
    return { ok: true, mode: "honeypot", reference: generateLeadReference(kind) };
  }

  const fullName = str(raw.name ?? raw.fullName, 120);
  const companyName = str(raw.company ?? raw.business ?? raw.companyName, 160);
  const email = str(raw.email, 160).toLowerCase();
  const phone = str(raw.phone, 40);
  const locale = str(raw.locale, 8) || null;
  const source = str(raw.source, 64) || `website:${kind}`;
  const consentRaw = raw.consent;
  const consent =
    consentRaw === true ||
    consentRaw === "1" ||
    consentRaw === "true" ||
    consentRaw === "on";

  const errors: Record<string, string> = {};
  if (!fullName) errors.name = "required";
  if (!email) errors.email = "required";
  else if (!EMAIL_RE.test(email)) errors.email = "email";
  if (!consent) errors.consent = "required";

  if (Object.keys(errors).length > 0) {
    return { ok: false, status: 400, errors };
  }

  const payload: Record<string, string> = {};
  for (const key of ALLOWED_EXTRA_KEYS[kind]) {
    const val = str(raw[key], key === "message" ? 2000 : 200);
    if (val) payload[key] = val;
  }

  const reference = generateLeadReference(kind);
  const supabase = getSupabaseAdmin();

  if (!supabase) {
    if (process.env.NODE_ENV === "production") {
      return {
        ok: false,
        status: 503,
        errors: { form: "storage_not_configured" },
      };
    }
    return { ok: true, mode: "local_unconfigured", reference };
  }

  const { error } = await supabase.from("website_leads").insert({
    reference,
    kind,
    full_name: fullName,
    company_name: companyName,
    email,
    phone,
    locale,
    source,
    consent,
    payload,
  });

  if (error) {
    console.error(`[website-leads:${kind}] insert failed:`, error.code ?? "unknown");
    return { ok: false, status: 500, errors: { form: "server" } };
  }

  return { ok: true, mode: "supabase", reference };
}

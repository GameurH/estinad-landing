import { NextResponse } from "next/server";
import { submitWebsiteLead } from "@/lib/leads";

export async function POST(request: Request) {
  const body = (await request.json().catch(() => ({}))) as Record<
    string,
    unknown
  >;
  const result = await submitWebsiteLead("enterprise", body);
  if (!result.ok) {
    return NextResponse.json(
      { ok: false, errors: result.errors },
      { status: result.status },
    );
  }
  return NextResponse.json({
    ok: true,
    mode: result.mode,
    reference: result.reference,
  });
}

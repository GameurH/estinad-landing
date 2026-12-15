"use client";

import { useSearchParams } from "next/navigation";
import { HardwareRequestForm, type HardwareRequestFormProps } from "./HardwareRequestForm";
import { isHardwareKitSlug } from "@/lib/hardware";

/** Quote form that preselects the kit named in the link. */
export function HardwareQuoteClient(props: Omit<HardwareRequestFormProps, "variant" | "endpoint" | "initialKit">) {
  const kit = useSearchParams().get("kit") ?? "";
  return <HardwareRequestForm {...props} variant="quote" endpoint="/api/hardware-quote" initialKit={isHardwareKitSlug(kit) ? kit : ""} />;
}

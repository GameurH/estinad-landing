import { notFound } from "next/navigation";

/** Internal component pages (Core, UI, Native, Importer, POS, Waiter, KDS) are not public. */
export function generateStaticParams() {
  return [];
}

export default function ComponentRoute() {
  notFound();
}

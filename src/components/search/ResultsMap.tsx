"use client";

import dynamic from "next/dynamic";
import type { MapHome } from "./types";

const loading = () => (
  <div className="h-full w-full bg-rf-surface-alt animate-pulse" />
);

// Both maps need the browser; load only the one in use.
const GoogleResultsMap = dynamic(
  () => import("./GoogleResultsMap").then((m) => m.GoogleResultsMap),
  { ssr: false, loading },
);
const LeafletResultsMap = dynamic(
  () => import("./LeafletResultsMap").then((m) => m.LeafletResultsMap),
  { ssr: false, loading },
);

/** Google Maps when NEXT_PUBLIC_GOOGLE_MAPS_API_KEY is set, else the free map. */
export function ResultsMap({ homes }: { homes: MapHome[] }) {
  const key = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;
  if (homes.length === 0) return null;
  return (
    <div className="relative h-[360px] lg:h-full min-h-[360px] overflow-hidden border border-rf-border">
      {key ? <GoogleResultsMap apiKey={key} homes={homes} /> : <LeafletResultsMap homes={homes} />}
    </div>
  );
}

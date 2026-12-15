import type { MarketPulse } from "@/lib/trestle";

const usd = (n: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(n);

/** Whole-market 30-day stats grid. Server component; renders nothing without data. */
export function AreaPulse({ pulse }: { pulse: MarketPulse | null }) {
  if (!pulse) return null;
  const stats = [
    { value: pulse.activeNow.toLocaleString(), label: "Homes for sale now" },
    { value: pulse.newLast30.toLocaleString(), label: "New listings, 30 days" },
    { value: pulse.soldLast30.toLocaleString(), label: "Homes sold, 30 days" },
    {
      value: pulse.medianSoldPrice ? usd(pulse.medianSoldPrice) : "—",
      label: "Median sale price",
    },
    {
      value:
        pulse.medianDaysOnMarket !== null ? `${pulse.medianDaysOnMarket} days` : "—",
      label: "Median time to sell",
    },
  ];
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-px bg-rf-border border border-rf-border">
      {stats.map((s) => (
        <div key={s.label} className="bg-rf-page p-6 md:p-8">
          <p className="font-serif text-3xl md:text-4xl text-rf-heading">{s.value}</p>
          <p className="rf-eyebrow text-rf-muted mt-2">{s.label}</p>
        </div>
      ))}
    </div>
  );
}

"use client";

import { useId, useState } from "react";

const usd = (n: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(Number.isFinite(n) ? n : 0);

function Field({
  label,
  value,
  onChange,
  step,
  suffix,
}: {
  label: string;
  value: number;
  onChange: (v: number) => void;
  step?: number;
  suffix?: string;
}) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="block rf-eyebrow text-rf-muted mb-2">
        {label}
        {suffix ? ` (${suffix})` : ""}
      </label>
      <input
        id={id}
        type="number"
        inputMode="decimal"
        min={0}
        step={step ?? 1}
        value={Number.isFinite(value) ? value : ""}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        className="w-full bg-transparent border-b border-rf-border py-3 text-xl font-serif text-rf-heading focus:border-rf-accent outline-none"
      />
    </div>
  );
}

/** Estimated monthly payment: principal & interest, tax, insurance, HOA. */
export function MortgageCalculator() {
  const [price, setPrice] = useState(1_500_000);
  const [downPct, setDownPct] = useState(20);
  const [rate, setRate] = useState(6.5);
  const [years, setYears] = useState(30);
  // LA County base rate is ~1%, plus local assessments: 1.2% is a typical estimate.
  const [taxPct, setTaxPct] = useState(1.2);
  const [insurance, setInsurance] = useState(2400);
  const [hoa, setHoa] = useState(0);

  const loan = price * (1 - downPct / 100);
  const r = rate / 100 / 12;
  const n = years * 12;
  const pi = n > 0 ? (r === 0 ? loan / n : (loan * r) / (1 - (1 + r) ** -n)) : 0;
  const tax = (price * taxPct) / 100 / 12;
  const ins = insurance / 12;
  const total = pi + tax + ins + (hoa || 0);

  const rows = [
    ["Principal & interest", pi],
    ["Property tax", tax],
    ["Homeowners insurance", ins],
    ["HOA dues", hoa || 0],
  ] as const;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
        <Field label="Home price" value={price} onChange={setPrice} step={10000} suffix="$" />
        <Field label="Down payment" value={downPct} onChange={setDownPct} step={1} suffix="%" />
        <Field label="Interest rate" value={rate} onChange={setRate} step={0.125} suffix="%" />
        <Field label="Loan term" value={years} onChange={setYears} step={5} suffix="years" />
        <Field label="Property tax" value={taxPct} onChange={setTaxPct} step={0.05} suffix="% / yr" />
        <Field label="Insurance" value={insurance} onChange={setInsurance} step={100} suffix="$ / yr" />
        <Field label="HOA dues" value={hoa} onChange={setHoa} step={50} suffix="$ / mo" />
      </div>

      <div className="bg-white border border-rf-border p-8 md:p-10 self-start">
        <p className="rf-eyebrow text-rf-muted mb-3">Estimated monthly payment</p>
        <p className="font-serif text-5xl md:text-6xl text-rf-heading mb-8" aria-live="polite">
          {usd(total)}
        </p>
        <dl className="border-t border-rf-border">
          {rows.map(([label, value]) => (
            <div key={label} className="flex justify-between py-3 border-b border-rf-border rf-body-sm">
              <dt>{label}</dt>
              <dd className="text-rf-heading">{usd(value)}</dd>
            </div>
          ))}
          <div className="flex justify-between py-3 rf-body-sm">
            <dt>Loan amount</dt>
            <dd className="text-rf-heading">{usd(loan)}</dd>
          </div>
        </dl>
      </div>
    </div>
  );
}

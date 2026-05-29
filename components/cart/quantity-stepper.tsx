"use client";

import { Minus, Plus } from "lucide-react";

type QuantityStepperProps = {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  label?: string;
};

export function QuantityStepper({
  value,
  onChange,
  min = 1,
  label = "So luong",
}: QuantityStepperProps) {
  return (
    <div className="inline-flex items-center overflow-hidden rounded-md border border-slate-200 bg-white">
      <button
        type="button"
        aria-label="Giam so luong"
        className="flex h-9 w-9 items-center justify-center text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
        disabled={value <= min}
        onClick={() => onChange(Math.max(min, value - 1))}
      >
        <Minus className="h-4 w-4" />
      </button>
      <label className="sr-only">{label}</label>
      <input
        className="h-9 w-12 border-x border-slate-200 text-center text-sm font-semibold outline-none"
        min={min}
        value={value}
        type="number"
        onChange={(event) => onChange(Number(event.target.value))}
      />
      <button
        type="button"
        aria-label="Tang so luong"
        className="flex h-9 w-9 items-center justify-center text-slate-600 transition hover:bg-slate-50"
        onClick={() => onChange(value + 1)}
      >
        <Plus className="h-4 w-4" />
      </button>
    </div>
  );
}

"use client";

import { useState } from "react";
import { Pencil, AlertCircle, CheckCircle2 } from "lucide-react";
import type { StepProps } from "./types";

type Field = {
  key: string;
  label: string;
  value: string;
  required?: boolean;
  missing?: boolean;
};

const INITIAL: Field[] = [
  {
    key: "shop_name",
    label: "Shop name",
    value: "Ramesh Hardware Store",
    required: true,
  },
  { key: "owner", label: "Owner", value: "Ramesh" },
  {
    key: "category",
    label: "Category",
    value: "Hardware & Tools",
    required: true,
  },
  {
    key: "products",
    label: "Products",
    value: "Nuts, bolts, paint, electrical wire, hand tools, plumbing",
  },
  {
    key: "hours",
    label: "Hours",
    value: "Mon–Sat · 9:00 AM – 9:00 PM · Sun closed",
  },
  {
    key: "phone",
    label: "Phone",
    value: "+91 98765 43210",
    required: true,
  },
  { key: "address", label: "Address", value: "", missing: true },
];

export function StepConfirm({ step, onPrev, onNext, Shell }: StepProps) {
  const [fields, setFields] = useState(INITIAL);
  const ok = fields.every((f) => !f.required || (f.value && !f.missing));

  return (
    <Shell
      step={step}
      eyebrow="Step 06"
      title="Here's what we understood."
      onPrev={onPrev}
      onNext={onNext}
      nextLabel="Confirm & continue"
      nextDisabled={!ok}
      footerHint="Tap any field to edit. Nothing goes live without your okay."
    >
      <div className="rounded-xl border border-[var(--hairline)] overflow-hidden divide-y divide-[var(--hairline)] bg-card">
        {fields.map((f) => (
          <div
            key={f.key}
            className="grid grid-cols-[140px_1fr_auto] items-start gap-4 px-5 py-4 hover:bg-background/40 transition-colors"
          >
            <div>
              <div className="text-xs font-mono uppercase tracking-[0.18em] text-muted-foreground">
                {f.label}
              </div>
              {f.required && (
                <div className="text-[10px] mt-1 text-accent font-mono uppercase tracking-widest">
                  Required
                </div>
              )}
            </div>
            <div>
              {f.missing ? (
                <div className="flex items-center gap-2 text-sm text-muted-foreground italic">
                  <AlertCircle className="h-4 w-4 text-accent" />
                  Not mentioned — please add manually
                </div>
              ) : (
                <input
                  value={f.value}
                  onChange={(e) =>
                    setFields((arr) =>
                      arr.map((x) =>
                        x.key === f.key ? { ...x, value: e.target.value } : x
                      )
                    )
                  }
                  className="w-full bg-transparent text-base font-display outline-none border-b border-transparent focus:border-foreground/40 transition-colors pb-1"
                />
              )}
            </div>
            <button className="text-muted-foreground hover:text-foreground transition-colors mt-1">
              <Pencil className="h-3.5 w-3.5" />
            </button>
          </div>
        ))}
      </div>
      <div className="mt-6 flex items-center gap-2 text-xs text-muted-foreground">
        <CheckCircle2 className="h-4 w-4 text-accent" />
        AI extracted {fields.filter((f) => !f.missing).length} of{" "}
        {fields.length} fields automatically.
      </div>
    </Shell>
  );
}
